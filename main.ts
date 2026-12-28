import{readdirSync as ls,readFileSync as rd,writeFileSync as wr}from'node:fs';
const name=ls('/input')[0];
const raw=rd('/input/'+name);
const kept=[];
let pos=0;
while(pos<raw.length){
  const nl=raw.indexOf(10,pos);
  const end=nl<0?raw.length:nl;
  if(end>pos){
    const slice=raw.subarray(pos,end);
    try{
      const val=JSON.parse(slice.toString('utf8'));
      if(val&&typeof val==='object'&&!Array.isArray(val))kept.push(slice,Buffer.from([10]));
    }catch{/* skip */}
  }
  if(nl<0)break;
  pos=nl+1;
}
wr('/output/'+name.replace(/\.in$/,'.out'),Buffer.concat(kept));
