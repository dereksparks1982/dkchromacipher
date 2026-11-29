"use strict";
function run({encode,decode,MAX}){
  let n=0;
  const assert=(ok,name)=>{if(!ok)throw new Error(name);n++;};
  const rejects=(fn,name)=>{let failed=false;try{fn()}catch{failed=true}assert(failed,name)};
  for(const s of ["","HONOUR","Честь и достоинство.","العربية","Art 🎨\n  exact spacing\r\n","e\u0301","A".repeat(16384)])assert(decode(encode(s))===s,"round trip");
  const svg=encode("Art becomes language.");
  assert(!svg.includes("Art becomes language."),"no plaintext");
  assert(!svg.includes("<metadata"),"no metadata");
  assert(encode("Art becomes language.")===svg,"deterministic");
  const lines=svg.trim().split("\n"),header=lines.shift(),end=lines.pop();
  assert(decode([header,...lines.reverse(),end].join("\n"))==="Art becomes language.","position, not file order");
  rejects(()=>decode(svg.replace(/fill="#[a-f0-9]+"/,'fill="#000000"')),"invalid colour");
  rejects(()=>decode(svg.replace(/fill="#[a-f0-9]+"/,m=>m.includes("#a8243b")?'fill="#eee8da"':'fill="#a8243b"')),"corrupted tile");
  rejects(()=>decode(svg.replace(/  <polygon[^\n]+\n/,"")),"missing face");
  rejects(()=>encode("a".repeat(MAX+1)),"size bound");
  return n;
}
module.exports=run;
