(function(root){
"use strict";
// CCC-1: visible colour and geometry only. No cryptographic secrecy.
const COLORS = ["#a8243b","#eee8da","#204b83","#bc9954"];
const PALETTES=Object.freeze({
  classic:Object.freeze(COLORS),
  enamel:Object.freeze(["#771b29","#f4d8a6","#112d45","#56a6a0"]),
  mineral:Object.freeze(["#272727","#fafafa","#cc79a7","#0072b2"])
});
const COLS = 16, TILE = 32, MAX = 16384;
function utf8(s) {
  return Array.from(encodeURIComponent(s).replace(/%([0-9A-F]{2})/g,(_,h)=>String.fromCharCode(parseInt(h,16))), c=>c.charCodeAt(0));
}
function textOf(b) {
  return decodeURIComponent(b.map(v=>"%"+v.toString(16).padStart(2,"0")).join(""));
}
function checksum(bytes) {
  let h=2166136261;
  for(const b of bytes) h=Math.imul(h^b,16777619)>>>0;
  return h;
}
function u32(n){return [n>>>24,(n>>>16)&255,(n>>>8)&255,n&255];}
function read32(b,i){return ((b[i]<<24)|(b[i+1]<<16)|(b[i+2]<<8)|b[i+3])>>>0;}
function faces(i) {
  const x=(i%COLS)*TILE,y=Math.floor(i/COLS)*TILE,s=TILE,h=s/2;
  const p=(a,b)=>(x+a)+","+(y+b);
  const a=p(0,0),b=p(s,0),c=p(s,s),d=p(0,s),m=p(h,h);
  return [[a,b,m],[b,c,m],[c,d,m],[d,a,m]].map(q=>q.join(" "));
}
function encode(s,palette="classic"){
  if(!Object.hasOwn(PALETTES,palette))throw new Error("Unknown palette");
  const colors=PALETTES[palette];
  if(typeof s!=="string")throw new TypeError("Text required");
  const bytes=utf8(s);
  if(bytes.length>MAX)throw new RangeError("Maximum 16384 UTF-8 bytes");
  const data=[67,67,67,1,...u32(bytes.length),...u32(checksum(bytes)),...bytes];
  const rows=Math.ceil(data.length/COLS),count=rows*COLS;
  let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(COLS*TILE)+' '+(rows*TILE)+'">\n';
  for(let i=0;i<count;i++){
    const v=((data[i]??0)+i)%256;
    for(let f=0;f<4;f++){
      svg+='  <polygon points="'+faces(i)[f]+'" fill="'+colors[(v>>>(6-2*f))&3]+'"/>\n';
    }
  }
  return svg+"</svg>\n";
}
function analyze(svg){
  if(typeof svg!=="string"||svg.length>12_000_000)throw new Error("Invalid artwork size");
  const lines=svg.trim().split(/\r?\n/);
  const header=lines.shift().match(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 512 ([0-9]+)">$/);
  if(!header||lines.pop()!=="</svg>")throw new Error("Unsupported CCC-1 artwork");
  const rows=Number(header[1])/TILE;
  if(!Number.isInteger(rows)||rows<1||rows>Math.ceil((MAX+12)/COLS))throw new Error("Invalid grid");
  const count=rows*COLS;
  if(lines.length!==count*4)throw new Error("Missing or extra faces");
  const lookup=new Map();
  for(let i=0;i<count;i++)for(let f=0;f<4;f++)lookup.set(faces(i)[f],i*4+f);
  const symbols=new Array(count*4).fill(-1);
  let palette=null;
  for(const line of lines){
    const m=line.trim().match(/^<polygon points="([^"]+)" fill="(#[0-9a-fA-F]{6})"\/>$/);
    if(!m)throw new Error("Unsupported face");
    const color=m[2].toLowerCase();
    const match=Object.keys(PALETTES).find(name=>PALETTES[name].includes(color));
    if(!match||(palette&&palette!==match))throw new Error("Unknown or mixed palette");
    palette=match;
    const i=lookup.get(m[1]),v=PALETTES[palette].indexOf(color);
    if(i===undefined||v<0||symbols[i]!==-1)throw new Error("Invalid or duplicate face");
    symbols[i]=v;
  }
  const data=[];
  for(let i=0;i<count;i++){
    let v=0;
    for(let f=0;f<4;f++)v=v*4+symbols[i*4+f];
    data.push((v-i%256+256)%256);
  }
  if(data.slice(0,4).join(",")!=="67,67,67,1")throw new Error("Invalid CCC-1 header");
  const len=read32(data,4);
  if(len>MAX||Math.ceil((12+len)/COLS)!==rows)throw new Error("Invalid payload length");
  const bytes=data.slice(12,12+len);
  if(data.slice(12+len).some(b=>b!==0)||checksum(bytes)!==read32(data,8))throw new Error("Artwork integrity check failed");
  return {text:textOf(bytes),palette,rows,cols:COLS,byteLength:len,digits:symbols,data};
}
function decode(svg){return analyze(svg).text;}
function inspect(art,coordinate){
  const m=String(coordinate).trim().toUpperCase().match(/^([A-P])([1-9][0-9]*)$/);
  if(!m)throw new Error("Use A1 through P"+art.rows);
  const col=m[1].charCodeAt(0)-65,row=Number(m[2])-1;
  if(row>=art.rows)throw new Error("Coordinate outside artwork");
  const index=row*COLS+col,digits=art.digits.slice(index*4,index*4+4);
  const value=digits.reduce((a,b)=>a*4+b,0);
  return {coordinate:m[1]+m[2],index,digits,colors:digits.map(v=>PALETTES[art.palette][v]),value,byte:art.data[index],
    role:index<4?"marker":index<8?"length":index<12?"checksum":index<12+art.byteLength?"message":"padding"};
}
const api=Object.freeze({encode,decode,analyze,inspect,PALETTES,COLORS,COLS,TILE,MAX});
if(typeof module==="object"&&module.exports)module.exports=api;
else root.ChromaCipher=api;
})(typeof globalThis==="object"?globalThis:this);
