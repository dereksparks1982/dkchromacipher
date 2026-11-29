"use strict";
const fs=require("node:fs");
const {encode,decode}=require("./src/chroma.cjs");
try {
  const [action,input,output,...rest]=process.argv.slice(2);
  if(!["encode","decode"].includes(action)||!input||!output||rest.length)throw Error("Usage: node cli.cjs encode|decode input output");
  const source=fs.readFileSync(input,"utf8");
  fs.writeFileSync(output,action==="encode"?encode(source):decode(source),{flag:"wx"});
} catch(e){console.error(e.message);process.exitCode=1;}
