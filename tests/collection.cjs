"use strict";
module.exports=function(api,manifest,read){
 let n=0;
 function check(ok,msg){if(!ok)throw Error(msg);n++}
 check(manifest.catalogVersion===1,"catalog schema");
 check(manifest.objects.length===4,"four reference studies");
 const ids=new Set(),paths=new Set();
 for(const o of manifest.objects){
  check(/^DKC-\d{4}$/.test(o.id)&&!ids.has(o.id),"unique accession-style identifier");ids.add(o.id);
  check(/^examples\/[a-z0-9-]+\.svg$/.test(o.artwork)&&!paths.has(o.artwork),"unique safe reference path");paths.add(o.artwork);
  check(/^[0-9a-f]{40}$/.test(o.sourceCommit),"provenance identifier");
  const a=api.analyze(read(o.artwork));
  check(a.text===o.reading,"published reading agrees with original artwork "+o.id);
  check(a.cols===o.columns&&a.rows===o.rows,"recorded dimensions");
  check(a.palette===o.palette&&a.style===o.style,"recorded composition");
  check((a.style==="classic"?"CCC-1":"CCC-2")===o.format,"recorded format");
  check(o.titleRu.length>0&&o.descriptionRu.length>0&&o.translationRu.length>0,"Russian exhibition text");
 }
 return n;
};
