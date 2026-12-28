import{readdirSync,readFileSync,writeFileSync}from'node:fs';
const f=readdirSync('/input')[0];
const buf=readFileSync('/input/'+f);
const out=[];
let start=0;
for(let i=0;i<=buf.length;i++){
  if(i===buf.length||buf[i]===10){
    if(i>start){
      const line=buf.subarray(start,i);
      try{
        const v=JSON.parse(line.toString('utf8'));
        if(v!==null&&typeof v==='object'&&!Array.isArray(v))out.push(line,Buffer.from('\n'));
      }catch{}
    }
    start=i+1;
  }
}
writeFileSync('/output/'+f.replace(/\.in$/,'.out'),Buffer.concat(out));
