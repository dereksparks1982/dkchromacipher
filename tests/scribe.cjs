"use strict";
module.exports=function run(api,foundation){
 const {encode,decode,analyze,inspect,PALETTES}=api;
 let count=0;
 const check=(ok,label)=>{if(!ok)throw Error(label);count++;};
 const rejects=(fn,label)=>{let failed=false;try{fn()}catch{failed=true}check(failed,label)};
 check(decode(foundation)==="Art becomes language.\nИскусство становится языком.","previous release");
 check(encode(decode(foundation))===foundation,"classic unchanged");
 for(const name of Object.keys(PALETTES)){
   for(const text of ["","Scribe","Честь\nЯзык","العربية 🎨"]){
     const svg=encode(text,name),art=analyze(svg);
     check(art.text===text&&art.palette===name,"palette round trip "+name);
     const a=inspect(art,"A1"),b=inspect(art,"B1");
     check(a.byte===67&&b.byte===67&&a.value===67&&b.value===68,"coordinate arithmetic");
     check(a.colors.every((c,i)=>c===PALETTES[name][a.digits[i]]),"face mapping");
   }
 }
 const art=analyze(encode("A"));
 check(inspect(art,"m1").role==="message"&&inspect(art,"M1").byte===65,"message coordinate");
 check(inspect(art,"P1").role==="padding","padding");
 rejects(()=>inspect(art,"Q1"),"column bounds");
 rejects(()=>inspect(art,"A0"),"row lower bound");
 rejects(()=>inspect(art,"A2"),"row upper bound");
 rejects(()=>encode("test","unknown"),"unknown palette");
 rejects(()=>decode(encode("test").replace(/fill="#[0-9a-f]+"/,'fill="#771b29"')),"mixed palettes");
 rejects(()=>decode(encode("test").replace("</svg>","<script>alert(1)</script></svg>")),"noncanonical markup");
 return count;
};
