/* Talks to a Follow Me Lights box over Wi-Fi. No extra packages needed.
 * It listens to http://box/events and sends changes back the same way the
 * box's own setup page does. */
"use strict";
const http = require("http");

// Everything the mirror is allowed to change, with the lowest and highest value.
const LIMITS = {
	Brightness: [5, 100],
	Color: [0, 16777215],
	Glow: [4, 60], // inches
	Lead: [0, 96], // inches
	Hold: [0.5, 30] // seconds
};

// "http://192.168.1.50:80/" or "192.168.1.50" or "follow-me-lights.local"
function parseAddress(text) {
	const m = /^(?:http:\/\/)?([a-z0-9][a-z0-9.-]*)(?::(\d{1,5}))?\/?$/i.exec(String(text || "").trim());
	return m ? { host: m[1], port: Number(m[2] || 80) } : null;
}

// "light|dark?|learn|seconds|left a,b|right a,b|x,y;x,y;" -> an object. Distances are millimeters.
function parseLive(text) {
	const a = String(text || "").split("|");
	if (a.length < 7) return null;
	const pair = (s) => s.split(",").map(Number);
	const [a0, a1] = pair(a[4]);
	const [b0, b1] = pair(a[5]);
	const people = a[6]
		.split(";")
		.filter(Boolean)
		.map(pair)
		.filter((p) => p.length === 2 && p.every(Number.isFinite));
	return { lux: parseFloat(a[0]), dark: a[1] === "1", a0, a1, b0, b1, people };
}

// Only the people who are really in the hall: not past the end, not through the side walls.
function peopleInHall(live, hallInches) {
	if (!live) return [];
	const far = (Number(hallInches) || 192) * 25.4 + 75;
	return live.people.filter(([x, y]) => y <= far && x >= live.a0 + live.a1 * y && x <= live.b0 + live.b1 * y);
}

class BoxLink {
	constructor(address, onChange, options = {}) {
		this.target = parseAddress(address);
		this.onChange = onChange;
		this.retry = options.retry || 5000;
		this.quiet = options.quiet || 45000; // no word for this long = start over
		this.state = { online: false, values: {}, live: null };
		this.stopped = false;
	}

	start() {
		if (!this.target || this.stopped) return;
		let buffer = "";
		let done = false;
		const again = () => {
			if (done) return;
			done = true;
			req.destroy();
			if (this.state.online) {
				this.state.online = false;
				this.state.live = null;
				this.onChange("online");
			}
			if (!this.stopped) this.timer = setTimeout(() => this.start(), this.retry);
		};
		const req = http.get({ ...this.target, path: "/events", headers: { Accept: "text/event-stream" }, agent: false }, (res) => {
			if (res.statusCode !== 200) return again();
			res.setEncoding("utf8");
			res.on("data", (part) => {
				buffer = (buffer + part).replace(/\r\n/g, "\n");
				let end;
				while ((end = buffer.indexOf("\n\n")) >= 0) {
					this.event(buffer.slice(0, end));
					buffer = buffer.slice(end + 2);
				}
				if (buffer.length > 65536) buffer = "";
			});
			res.on("end", again);
			res.on("error", again);
			res.on("close", again);
		});
		req.setTimeout(this.quiet, again);
		req.on("error", again);
		this.req = req;
	}

	stop() {
		this.stopped = true;
		clearTimeout(this.timer);
		if (this.req) this.req.destroy();
	}

	event(block) {
		let name = "message";
		const data = [];
		for (const line of block.split("\n")) {
			if (line.startsWith("event:")) name = line.slice(6).trim();
			else if (line.startsWith("data:")) data.push(line.slice(5).replace(/^ /, ""));
		}
		if (!this.state.online) {
			this.state.online = true;
			this.onChange("online");
		}
		if (name !== "state") return;
		let d;
		try {
			d = JSON.parse(data.join("\n"));
		} catch {
			return;
		}
		const [kind, key] = String(d.id || "").split("/");
		if (kind === "text_sensor" && key === "Live") {
			this.state.live = parseLive(d.value || d.state);
			this.onChange("live");
		} else if (kind === "switch" && (key === "Power" || key === "AnyTime")) {
			this.state.values[key] = d.value === true || d.state === "ON";
			this.onChange("values", key);
		} else if ((kind === "number" || kind === "sensor") && (key in LIMITS || key === "HallLength" || key === "HallWidth")) {
			const v = Number(d.value);
			if (!Number.isFinite(v)) return;
			this.state.values[key] = v;
			this.onChange("values", key);
		}
	}

	set(key, value) {
		if (!this.target) return Promise.resolve(false);
		let path;
		if (key === "Power") path = `/switch/Power/${value ? "turn_on" : "turn_off"}`;
		else if (Object.hasOwn(LIMITS, key) && Number.isFinite(Number(value))) {
			const [low, high] = LIMITS[key];
			let v = Math.min(high, Math.max(low, Number(value)));
			v = key === "Hold" ? Math.round(v * 10) / 10 : Math.round(v);
			path = `/number/${key}/set?value=${v}`;
		} else return Promise.resolve(false);
		return new Promise((resolve) => {
			const req = http.request({ ...this.target, path, method: "POST", headers: { "Content-Length": 0 }, agent: false }, (res) => {
				res.resume();
				resolve(res.statusCode === 200);
			});
			req.setTimeout(5000, () => req.destroy());
			req.on("error", () => resolve(false));
			req.end();
		});
	}
}

module.exports = { BoxLink, parseAddress, parseLive, peopleInHall, LIMITS };
