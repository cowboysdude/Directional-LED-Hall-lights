/* global Module */
/* MMM-FollowMe: see and control Follow Me Lights from the mirror.
 * https://github.com/cowboysdude/Directional-LED-Hall-lights */

Module.register("MMM-FollowMe", {
	requiresVersion: "2.22.0",

	defaults: {
		address: "follow-me-lights.local", // where the lights are on your Wi-Fi
		title: "Hall lights",
		width: 340,
		showMap: true, // the moving picture of the hall
		showControls: true, // the buttons. false = just look
		wakeMirror: false, // true = the mirror goes black until somebody is in the hall
		sleepAfter: 120, // seconds with nobody in the hall before it goes black
		// Leave these out to keep whatever the lights are set to now.
		brightness: null, // 5 to 100
		color: null, // like "#ffb45a"
		glow: null, // inches each side, 4 to 60
		ahead: null, // inches, 0 to 96
		stayOn: null // seconds, 0.5 to 30
	},

	colors: [
		["White", 0xffffff],
		["Warm white", 0xffb45a],
		["Amber", 0xff7800],
		["Red", 0xff0000],
		["Green", 0x00ff00],
		["Blue", 0x0000ff]
	],

	sliders: [
		["Brightness", "Brightness", 5, 100, 5, (v) => `${v}%`],
		["Glow", "Glow size", 4, 60, 2, (v) => feet(v)],
		["Lead", "How far ahead of you", 0, 96, 3, (v) => feet(v)],
		["Hold", "Stays on for", 0.5, 30, 0.5, (v) => `${v} sec`]
	],

	getStyles() {
		return ["MMM-FollowMe.css"];
	},

	start() {
		this.box = { online: false, values: {}, people: [], sides: null, dark: true };
		this.shown = [];
		this.held = {};
		this.timers = {};
		this.lastPerson = Date.now();
		this.somebody = null;
		const c = this.config;
		const settings = {};
		const put = (key, v) => v !== null && v !== "" && Number.isFinite(Number(v)) && (settings[key] = Number(v));
		put("Brightness", c.brightness);
		put("Glow", c.glow);
		put("Lead", c.ahead);
		put("Hold", c.stayOn);
		const hex = /^#?([0-9a-f]{6})$/i.exec(c.color || "");
		if (hex) settings.Color = parseInt(hex[1], 16);
		this.sendSocketNotification("FOLLOWME_START", { address: c.address, settings });
		if (c.wakeMirror) setInterval(() => this.checkSleep(), 1000);
	},

	notificationReceived(what, value) {
		if (what === "FOLLOWME_ON") this.change("Power", true);
		else if (what === "FOLLOWME_OFF") this.change("Power", false);
		else if (what === "FOLLOWME_BRIGHTNESS" && Number.isFinite(Number(value))) this.change("Brightness", Number(value));
	},

	socketNotificationReceived(what, data) {
		if (what !== "FOLLOWME_STATE" || data.address !== this.config.address) return;
		const now = Date.now();
		// While a finger is on a slider, the box's older answer must not make it jump back.
		for (const key of Object.keys(this.held)) {
			if (this.held[key].until > now) data.values[key] = this.held[key].value;
			else delete this.held[key];
		}
		this.box = data;
		const here = data.online && data.people.length > 0;
		if (here) this.lastPerson = now;
		if (here !== this.somebody) {
			if (this.somebody !== null || here) this.sendNotification(here ? "FOLLOWME_PERSON" : "FOLLOWME_EMPTY", { address: data.address });
			this.somebody = here;
		}
		if (this.config.wakeMirror) this.checkSleep();
		this.paint();
		this.animate();
	},

	change(key, value) {
		this.box.values[key] = value;
		this.held[key] = { value, until: Date.now() + 1500 };
		this.paint();
		this.draw();
		clearTimeout(this.timers[key]);
		this.timers[key] = setTimeout(() => this.sendSocketNotification("FOLLOWME_SET", { address: this.config.address, key, value }), 150);
	},

	/* ---------- what you see ---------- */

	getDom() {
		if (this.root) return this.root;
		const el = (tag, cls, text) => {
			const e = document.createElement(tag);
			if (cls) e.className = cls;
			if (text) e.textContent = text;
			return e;
		};
		const root = (this.root = el("div", "followme"));
		root.style.width = `${Number(this.config.width) || 340}px`;
		const top = el("div", "fm-top");
		const words = el("div", "fm-words");
		this.titleEl = el("div", "fm-title", this.config.title);
		this.statusEl = el("div", "fm-status", "Looking for the lights...");
		words.append(this.titleEl, this.statusEl);
		top.append(words);
		root.append(top);

		if (this.config.showMap) {
			this.canvas = el("canvas", "fm-map");
			root.append(this.canvas);
		}
		if (!this.config.showControls) return root;

		this.power = el("button", "fm-power");
		this.power.type = "button";
		this.power.append(el("span"));
		this.power.setAttribute("aria-label", "Lights on or off");
		this.power.addEventListener("click", () => this.change("Power", !this.box.values.Power));
		top.append(this.power);

		this.controls = el("div", "fm-controls");
		this.inputs = {};
		const slider = ([key, label, min, max, step, words]) => {
			const row = el("div", "fm-row");
			const head = el("div", "fm-label");
			const out = el("b");
			head.append(el("span", "", label), out);
			const line = el("div", "fm-line");
			const input = el("input");
			Object.assign(input, { type: "range", min, max, step });
			input.setAttribute("aria-label", label);
			input.addEventListener("input", () => this.change(key, Number(input.value)));
			const nudge = (sign, by) => {
				const b = el("button", "fm-step", sign);
				b.type = "button";
				b.setAttribute("aria-label", `${label} ${by < 0 ? "less" : "more"}`);
				b.addEventListener("click", () => {
					const v = Math.min(max, Math.max(min, Number(this.box.values[key] ?? min) + by));
					this.change(key, Math.round(v * 10) / 10);
				});
				return b;
			};
			line.append(nudge("\u2212", -step), input, nudge("+", step));
			row.append(head, line);
			this.inputs[key] = { input, out, words };
			return row;
		};
		this.controls.append(slider(this.sliders[0]));

		const dots = el("div", "fm-colors");
		this.dots = this.colors.map(([name, value]) => {
			const b = el("button");
			b.type = "button";
			b.style.background = `#${value.toString(16).padStart(6, "0")}`;
			b.setAttribute("aria-label", name);
			b.addEventListener("click", () => this.change("Color", value));
			dots.append(b);
			return [b, value];
		});
		this.controls.append(dots);

		const more = el("button", "fm-more", "More settings");
		more.type = "button";
		const extra = el("div", "fm-extra");
		extra.hidden = true;
		this.sliders.slice(1).forEach((s) => extra.append(slider(s)));
		more.addEventListener("click", () => {
			extra.hidden = !extra.hidden;
			more.textContent = extra.hidden ? "More settings" : "Fewer settings";
		});
		this.controls.append(more, extra);
		root.append(this.controls);
		this.paint();
		return root;
	},

	paint() {
		if (!this.root) return;
		const { online, values: v, people, dark, badAddress } = this.box;
		const n = people.length;
		let text;
		if (badAddress) text = "Check the address in config.js";
		else if (!online) text = "Looking for the lights...";
		else if (v.Power === false) text = "Lights are turned off";
		else if (n > 1) text = `${n} people in the hall`;
		else if (n === 1) text = `Somebody's here, ${feet(Math.round(people[0][1] / 25.4))} from the box`;
		else text = "Nobody in the hall";
		if (online && v.Power !== false && !dark && !v.AnyTime) text += ". Waiting for dark";
		this.statusEl.textContent = text;
		this.root.classList.toggle("fm-lost", !online);
		if (!this.controls) return;
		this.power.classList.toggle("fm-on", !!v.Power);
		this.power.setAttribute("aria-pressed", String(!!v.Power));
		for (const [key, { input, out, words }] of Object.entries(this.inputs)) {
			if (v[key] === undefined) continue;
			input.value = v[key];
			input.style.setProperty("--fill", `${((v[key] - input.min) / (input.max - input.min)) * 100}%`);
			out.textContent = words(v[key]);
		}
		for (const [b, value] of this.dots) b.classList.toggle("fm-picked", v.Color === value);
	},

	// Only runs while somebody is moving, so it's easy on a small Raspberry Pi.
	animate() {
		if (!this.canvas || this.running) return;
		this.running = true;
		const step = () => {
			const goal = this.box.people;
			let moving = goal.length !== this.shown.length;
			this.shown = goal.map((p, i) => {
				const o = this.shown[i];
				if (!o || Math.abs(o[1] - p[1]) > 1500) return [...p];
				const dx = p[0] - o[0];
				const dy = p[1] - o[1];
				if (Math.abs(dx) + Math.abs(dy) < 8) return [...p];
				moving = true;
				return [o[0] + dx * 0.2, o[1] + dy * 0.2];
			});
			this.draw();
			if (moving) setTimeout(() => requestAnimationFrame(step), 33);
			else this.running = false;
		};
		requestAnimationFrame(step);
	},

	draw() {
		const c = this.canvas;
		if (!c || !c.clientWidth) return;
		const r = window.devicePixelRatio || 1;
		const w = c.clientWidth;
		const h = c.clientHeight;
		if (c.width !== Math.round(w * r)) c.width = Math.round(w * r);
		if (c.height !== Math.round(h * r)) c.height = Math.round(h * r);
		const g = c.getContext("2d");
		g.setTransform(r, 0, 0, r, 0, 0);
		g.clearRect(0, 0, w, h);
		const { values: v, sides, online, dark } = this.box;
		const len = (v.HallLength || 192) * 25.4;
		const left = 12;
		const right = w - 4;
		const top = 10;
		const floor = h - 24;
		const X = (y) => left + (Math.min(y, len) / len) * (right - left);
		const Y = (x, y) => {
			const [a0, a1, b0, b1] = sides || [-900, 0, 900, 0];
			const a = a0 + a1 * y;
			const b = b0 + b1 * y;
			const p = b > a ? (x - a) / (b - a) : 0.5;
			return top + 14 + Math.min(1, Math.max(0, p)) * (floor - top - 28);
		};
		const rgb = [16, 8, 0].map((s) => ((v.Color ?? 0xffffff) >> s) & 255).join();
		const lit = online && v.Power !== false && (dark || v.AnyTime);
		const power = 0.45 + (v.Brightness ?? 60) / 182;
		const reach = Math.max(18, (((v.Glow || 16) * 25.4) / len) * (right - left) * 1.5);

		g.fillStyle = "#17181a";
		g.fillRect(left, top, right - left, floor - top);
		if (lit) {
			g.save();
			g.beginPath();
			g.rect(left, top, right - left, floor - top);
			g.clip();
			for (const p of this.shown) {
				const size = reach * 2;
				const glow = g.createRadialGradient(X(p[1]), top, 0, X(p[1]), top, size);
				glow.addColorStop(0, `rgba(${rgb},${0.55 * power})`);
				glow.addColorStop(1, `rgba(${rgb},0)`);
				g.fillStyle = glow;
				g.fillRect(left, top, right - left, floor - top);
			}
			g.restore();
		}
		const count = Math.max(12, Math.floor((right - left) / 8));
		for (let i = 0; i < count; i++) {
			const x = left + 3 + (i / (count - 1)) * (right - left - 6);
			let a = 0;
			if (lit) for (const p of this.shown) a = Math.max(a, 1 - Math.abs(x - X(p[1])) / reach);
			g.fillStyle = a > 0 ? `rgba(${rgb},${Math.min(1, 0.25 + a * power)})` : "#4a4c50";
			g.beginPath();
			g.arc(x, top, a > 0 ? 2.8 : 1.6, 0, 7);
			g.fill();
		}
		g.fillStyle = "#fff";
		g.fillRect(left - 8, (top + floor) / 2 - 11, 5, 22);
		for (const p of this.shown) {
			const x = Math.min(right - 8, X(p[1]));
			const y = Y(p[0], p[1]);
			g.fillStyle = "rgba(255,255,255,.22)";
			g.beginPath();
			g.arc(x, y, 12, 0, 7);
			g.fill();
			g.fillStyle = "#fff";
			g.beginPath();
			g.arc(x, y, 6, 0, 7);
			g.fill();
		}
		g.fillStyle = "#999";
		g.font = "13px sans-serif";
		g.textAlign = "left";
		g.fillText("Box", left - 8, h - 6);
		g.textAlign = "right";
		g.fillText(`Far end, ${feet(Math.round(len / 25.4))}`, right, h - 6);
	},

	/* ---------- waking the mirror ---------- */

	checkSleep() {
		// If the lights can't be reached, the mirror stays on.
		const wait = Math.max(5, Number(this.config.sleepAfter) || 120) * 1000;
		const sleep = this.box.online && Date.now() - this.lastPerson > wait;
		if (sleep === !!this.asleep) return;
		this.asleep = sleep;
		if (!this.cover) {
			this.cover = document.createElement("div");
			this.cover.className = "fm-cover";
			this.cover.addEventListener("click", () => {
				this.lastPerson = Date.now();
				this.checkSleep();
			});
			document.body.append(this.cover);
		}
		this.cover.classList.toggle("fm-asleep", sleep);
	},

	resume() {
		this.draw();
	}
});

// 53 -> "4 ft 5 in"
function feet(inches) {
	const f = Math.floor(inches / 12);
	const i = Math.round(inches % 12);
	return `${f ? `${f} ft` : ""}${f && i ? " " : ""}${i || !f ? `${i} in` : ""}`;
}
