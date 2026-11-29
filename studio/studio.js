"use strict";
const C=window.ChromaCipher,$=id=>document.getElementById(id);
const en={subtitle:"Scribe · Where art becomes language",language:"Language",compose:"Compose",message:"Message",palette:"Palette",classic:"Crimson, ivory, royal blue, gold",enamel:"Enamel",mineral:"Mineral",generate:"Compose artwork",save:"Save SVG",png:"Save PNG",interpret:"Interpret",open:"Open original SVG artwork",recovered:"Recovered text",warning:"Public visual encoding, not encryption. PNG is for viewing and printing; only canonical SVG can currently be decoded.",artwork:"Artwork",reader:"Coordinate reader",guide:"Read north, east, south, west. Multiply digits by 64, 16, 4, 1, then subtract the zero-based tile index modulo 256.",coordinate:"Coordinate",inspect:"Inspect tile",ok:"Artwork verified.",bad:"Could not read or create artwork. Check the input and file format.",pngLimit:"PNG export exceeds 8192 pixels on the long edge. Save SVG instead.",pngBad:"PNG export failed.",bytes:"UTF-8 bytes",rows:"rows",index:"Index",digits:"Digits (N E S W)",value:"Colour value",byte:"Decoded byte",role:"Role",marker:"Format marker",length:"Length",checksum:"Checksum",messageRole:"Message",padding:"Padding"};
const ru={subtitle:"Писец · Искусство становится языком",language:"Язык",compose:"Создание",message:"Сообщение",palette:"Палитра",classic:"Багряный, слоновая кость, синий, золотой",enamel:"Эмаль",mineral:"Минерал",generate:"Создать изображение",save:"Сохранить векторное изображение",png:"Сохранить растровое изображение",interpret:"Расшифровка",open:"Открыть исходное векторное изображение",recovered:"Восстановленный текст",warning:"Открытое визуальное кодирование не является шифрованием. Растровые изображения предназначены для просмотра и печати; распознаются только исходные векторные изображения.",artwork:"Изображение",reader:"Чтение координат",guide:"Читайте северную, восточную, южную и западную грани. Умножьте цифры на 64, 16, 4 и 1, затем вычтите номер плитки, начиная с нуля, по модулю 256.",coordinate:"Координата",inspect:"Прочитать плитку",ok:"Изображение проверено.",bad:"Не удалось прочитать или создать изображение. Проверьте данные и формат файла.",pngLimit:"Длинная сторона превышает 8192 пикселя. Сохраните векторное изображение.",pngBad:"Не удалось сохранить растровое изображение.",bytes:"байт текста",rows:"рядов",index:"Номер",digits:"Цифры (С В Ю З)",value:"Значение цвета",byte:"Прочитанный байт",role:"Назначение",marker:"Признак формата",length:"Длина",checksum:"Контрольная сумма",messageRole:"Сообщение",padding:"Заполнение"};
let lang=en,svg="",art=null,previewUrl="",status="";
function setStatus(key){status=key;$("status").textContent=lang[key]||"";}
function sync(){
 document.documentElement.lang=$("language").value;
 lang=$("language").value==="ru"?ru:en;
 for(const el of document.querySelectorAll("[data-t]"))el.textContent=lang[el.dataset.t];
 setStatus(status);renderDetails();
}
function renderDetails(){
 const legend=$("legend");legend.replaceChildren();
 const colors=C.PALETTES[art?.palette||$("palette").value];
 colors.forEach((color,i)=>{
  const span=document.createElement("span"),swatch=document.createElement("i");
  span.className="swatch";swatch.style.backgroundColor=color;span.append(swatch,document.createTextNode(String(i)));legend.append(span);
 });
 $("stats").textContent=art?art.byteLength+" "+lang.bytes+" · "+art.rows+" "+lang.rows:"";
 if(art)showTile();
}
function showTile(){
 try{
  const v=C.inspect(art,$("coordinate").value);
  $("tile").textContent=v.coordinate+"\n"+lang.index+": "+v.index+"\n"+lang.digits+": "+v.digits.join(" ")+"\n"+lang.value+": "+v.value+"\n"+lang.byte+": "+v.byte+"\n"+lang.role+": "+lang[v.role==="message"?"messageRole":v.role];
 }catch{$("tile").textContent=lang.bad;}
}
function present(source){
 const verified=C.analyze(source);
 // Preview a fresh canonical drawing rather than executing imported markup.
 svg=C.encode(verified.text,verified.palette);art=C.analyze(svg);
 if(previewUrl)URL.revokeObjectURL(previewUrl);
 previewUrl=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml"}));
 $("art").src=previewUrl;$("art").hidden=false;$("palette").value=art.palette;
 $("result").value=art.text;
 for(const id of ["save","png","inspect"])$(id).disabled=false;
 $("coordinate").value="A1";renderDetails();setStatus("ok");
}
function download(blob,name){
 const url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$("language").addEventListener("change",sync);
$("palette").addEventListener("change",()=>{renderDetails()});
$("generate").addEventListener("click",()=>{try{present(C.encode($("message").value,$("palette").value));}catch{setStatus("bad")}});
$("open").addEventListener("change",async()=>{
 const file=$("open").files[0];if(!file)return;
 try{if(file.size>12000000)throw Error();present(await file.text());}catch{setStatus("bad")}finally{$("open").value=""}
});
$("save").addEventListener("click",()=>{if(art)download(new Blob([svg],{type:"image/svg+xml"}),"chromacipher.svg")});
$("png").addEventListener("click",async()=>{
 if(!art)return;
 const source=svg,rows=art.rows,w=512,h=rows*32;
 if(h>8192){setStatus("pngLimit");return;}
 const url=URL.createObjectURL(new Blob([source],{type:"image/svg+xml"}));
 try{
  const img=new Image();img.src=url;await img.decode();
  const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
  canvas.getContext("2d").drawImage(img,0,0,w,h);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
  if(!blob)throw Error();download(blob,"chromacipher.png");
 }catch{setStatus("pngBad")}finally{URL.revokeObjectURL(url)}
});
$("inspect").addEventListener("click",showTile);
$("coordinate").addEventListener("change",showTile);
$("art").addEventListener("click",e=>{
 if(!art)return;const rect=e.currentTarget.getBoundingClientRect();
 const col=Math.min(15,Math.max(0,Math.floor((e.clientX-rect.left)/rect.width*16)));
 const row=Math.min(art.rows-1,Math.max(0,Math.floor((e.clientY-rect.top)/rect.height*art.rows)));
 $("coordinate").value=String.fromCharCode(65+col)+(row+1);showTile();
});
sync();
