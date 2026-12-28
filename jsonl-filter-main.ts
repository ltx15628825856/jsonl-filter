const fs=require('fs');
const buf=fs.readFileSync(process.argv[2]);
const out=[];
let start=0;
for(let i=0;i<=buf.length;i++){
  if(i===buf.length||buf[i]===10){
    if(i>start||i<buf.length){
      const line=buf.subarray(start,i);
      try{
        const v=JSON.parse(line.toString('utf8'));
        if(v!==null&&typeof v==='object'&&!Array.isArray(v)){
          out.push(line,Buffer.from('\n'));
        }
      }catch{}
    }
    start=i+1;
  }
}
process.stdout.write(Buffer.concat(out));
