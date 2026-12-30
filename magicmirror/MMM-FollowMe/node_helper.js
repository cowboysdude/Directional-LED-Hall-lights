"use strict";
const NodeHelper = require("node_helper");
const Log = require("logger");
const { BoxLink, peopleInHall, parseAddress } = require("./boxlink");

module.exports = NodeHelper.create({
	start() {
		this.boxes = new Map();
	},

	stop() {
		for (const box of this.boxes.values()) box.link.stop();
	},

	socketNotificationReceived(what, data) {
		if (!data || typeof data.address !== "string") return;
		if (what === "FOLLOWME_START") this.open(data);
		else if (what === "FOLLOWME_SET") this.change(data);
	},

	open({ address, settings }) {
		if (!parseAddress(address)) {
			Log.error(`[MMM-FollowMe] This address doesn't look right: ${address}`);
			this.sendSocketNotification("FOLLOWME_STATE", { address, online: false, badAddress: true, values: {}, people: [] });
			return;
		}
		let box = this.boxes.get(address);
		if (box) return this.tell(address, box, true); // the mirror page was reloaded
		box = { settings: settings || {}, sent: {}, last: "" };
		box.link = new BoxLink(address, (what, key) => {
			if (what === "online") {
				Log.info(`[MMM-FollowMe] ${address} ${box.link.state.online ? "connected" : "not answering, will keep trying"}`);
				box.sent = {};
			}
			if (what === "values") this.applySetting(box, key);
			this.tell(address, box);
		});
		this.boxes.set(address, box);
		Log.info(`[MMM-FollowMe] Looking for the lights at ${address}`);
		box.link.start();
	},

	// Settings typed into config.js are sent once each time the lights connect.
	applySetting(box, key) {
		if (!(key in box.settings) || box.sent[key]) return;
		box.sent[key] = true;
		if (box.link.state.values[key] !== box.settings[key]) box.link.set(key, box.settings[key]);
	},

	async change({ address, key, value }) {
		const box = this.boxes.get(address);
		if (!box) return;
		if (!(await box.link.set(key, value))) this.tell(address, box, true);
	},

	tell(address, box, force) {
		const { online, values, live } = box.link.state;
		const message = {
			address,
			online,
			values,
			people: peopleInHall(live, values.HallLength),
			sides: live ? [live.a0, live.a1, live.b0, live.b1] : null,
			dark: !live || live.dark || Number.isNaN(live.lux)
		};
		const text = JSON.stringify(message);
		if (!force && text === box.last) return;
		box.last = text;
		this.sendSocketNotification("FOLLOWME_STATE", message);
	}
});
