"use strict";
module.exports=function(api){
 let n=0;const assert=(ok,label)=>{if(!ok)throw Error(label);n++};
 const rejects=(f,label)=>{let bad=false;try{f()}catch{bad=true}assert(bad,label)};
 for(const style of ["constructivist","stained"])for(const cols of [8,16,24])for(const palette of Object.keys(api.PALETTES)){
  const s="Art becomes language.\nИскусство становится языком. 🎨";
  const svg=api.encode(s,palette,style,cols),a=api.analyze(svg);
  assert(a.text===s&&a.cols===cols&&a.style===style&&a.palette===palette,"composition");
  assert(api.encode(a.text,a.palette,a.style,a.cols)===svg,"determinism");
  const lines=svg.trim().split("\n"),first=lines.shift(),last=lines.pop();
  assert(api.decode([first,...lines.reverse(),last].join("\n"))===s,"visible geometry not markup order");
  assert(api.inspect(a,"A1").byte===67,"coordinate marker");
  assert(api.inspect(a,String.fromCharCode(64+cols)+a.rows).index===cols*a.rows-1,"coordinate bounds");
  rejects(()=>api.inspect(a,String.fromCharCode(65+cols)+"1"),"outside column");
  rejects(()=>api.decode(svg.replace(/<polygon points="[^"]+"/,'<polygon points="0,0 1,1 2,2"')),"geometry corruption");
 }
 rejects(()=>api.encode("a","classic","classic",8),"legacy width");
 rejects(()=>api.encode("a","classic","bad",16),"unknown style");
 return n;
};
