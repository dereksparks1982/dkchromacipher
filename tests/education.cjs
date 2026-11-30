"use strict";
module.exports=function(catalog,sources,lessons,read,exists){
 let n=0;function ok(v,m){if(!v)throw Error(m);n++}
 const ids=new Set(catalog.objects.map(o=>o.id));
 ok(sources.sources.length===5,"source count");
 ok(new Set(sources.sources.map(s=>s.id)).size===sources.sources.length,"source IDs");
 ok(lessons.lessons.length===3,"lesson count");
 for(const s of sources.sources)ok(s.url.startsWith("https://")&&s.description&&s.ruDescription,"source record");
 for(const l of lessons.lessons)ok(l.works.every(id=>ids.has(id))&&l.answer&&l.answerRu,"lesson references");
 for(const suffix of ["",".ru"]){
  for(const page of ["index","history","learn"]){
   const p="collection/"+page+suffix+".html",html=read(p);
   ok(html.includes('lang="'+(suffix?"ru":"en")+'"'),"page language");
   for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const url=m[1];if(url.startsWith("https://")||url.startsWith("#"))continue;
    const local=url.startsWith("../")?url.slice(3):"collection/"+url;
    ok(exists(local),"missing linked file "+local);
   }
   if(page==="history")for(const s of sources.sources)ok(html.includes(s.url),"historical citation");
   if(page==="learn")for(const l of lessons.lessons)ok(html.includes('id="'+l.id+'"'),"lesson visible");
  }
 }
 return n;
};
