// Laadt de pagina (data.js, engine.js, app.js) in node, met een document dat alles slikt. Zo test
// tests/test_ui_pilot2.py wat de pagina toont zonder browser. Gebruik: node tests/pagina.js < scenario.js
"use strict";
const pad = require("path").join(__dirname, "..", "ui");
const niets = new Proxy(function () {}, {
  get: (t, k) => (k === Symbol.toPrimitive ? () => "" : k === "then" ? undefined : k in t ? t[k] : niets),
  set: (t, k, v) => { t[k] = v; return true; },
  apply: () => niets,
});
const opslag = {};
globalThis.window = globalThis;
globalThis.document = niets;
globalThis.localStorage = { getItem: (k) => opslag[k] ?? null, setItem: (k, v) => { opslag[k] = v; } };
globalThis.scrollTo = () => {};
globalThis.setTimeout = () => 0;
require(pad + "/data.js");
globalThis.Motor = require(pad + "/engine.js");
require(pad + "/app.js");
const uit = new Function("P", "invoer", require("fs").readFileSync(0, "utf8"))(globalThis.Pilot, JSON.parse(process.argv[2] || "null"));
process.stdout.write(JSON.stringify(uit));
