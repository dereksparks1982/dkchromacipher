"use strict";
const api=require("../src/chroma.cjs");
const fs=require("node:fs");
const base=require("./cases.cjs")(api);
const next=require("./scribe.cjs")(api,fs.readFileSync(require("node:path").join(__dirname,"../examples/foundation.svg"),"utf8"));
const architect=require("./architect.cjs")(api);
console.log("PASS: "+(base+next+architect)+" assertions");
