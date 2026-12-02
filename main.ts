import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const X=c=>({$:c}),isE=v=>!!v&&typeof v==='object',fl=Math.floor,mn=Math.min,mx=Math.max;
const[eD,eV,eR,eN,eA,eU,eC]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(X);
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const rp=s=>{s=s.replaceAll('$','');return[s.charCodeAt(0)-64,+s.slice(1)]};
const lv=o=>{const j='&+-*/^'.indexOf(o);return j>=0?j+2:/^[=<>]/.test(o)?1:0};
const NT=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?%?$/;
const toN=v=>{if(isE(v))throw v;if(typeof v==='number')return v;if(typeof v==='boolean')return+v;if(v===null)return 0;
const t=v.trim();if(NT.test(t))return parseFloat(t)/(t.endsWith('%')?100:1);throw eV};
const toS=v=>{if(isE(v))throw v;return typeof v==='string'?v:v===null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)))};
const toB=v=>{if(isE(v))throw v;if(typeof v==='boolean')return v;if(typeof v==='number')return v!==0;if(v===null)return false;
if(/^(TRUE|FALSE)$/i.test(v))return v.toUpperCase()==='TRUE';throw eV};
const toI=v=>Math.trunc(toN(v)),rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const zb=(v,o)=>v??(typeof o==='number'?0:typeof o==='string'?'':false);
function CV(a,b){
if(a===null||b===null){a=zb(a,b);b=zb(b,a)}
const x=rk(a),y=rk(b);if(x!==y)return x-y;
if(x===1){a=a.toLowerCase();b=b.toLowerCase()}
return a<b?-1:a>b?1:0}
function book(text){
const C=new Map(),K=(c,r)=>r*32+c;
let RFS=[];
function parse(src){
const ts=[];let m,i=0;TK.lastIndex=0;RFS=[];
while(m=TK.exec(src))ts.push(m);
const op=v=>ts[i]?.[5]===v;
function prim(){const t=ts[i++];
if(t[1]||t[2]){const v=t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"');return()=>v}
if(t[3]){const[a,b]=t[3].split(':').map(rp);
if(!b){const f=()=>get(a[0],a[1]);f.rng=[a[0],a[1],a[0],a[1]];RFS.push(K(a[0],a[1]));return f}
const g=[mn(a[0],b[0]),mn(a[1],b[1]),mx(a[0],b[0]),mx(a[1],b[1])],f=()=>{throw eV};f.rng=g;
for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++)RFS.push(K(c,r));return f}
if(t[4]){if(op('(')){i++;const as=[];if(!op(')')){as.push(E(1));while(op(',')){i++;as.push(E(1))}}i++;return()=>call(t[4].toUpperCase(),as)}
if(/^(TRUE|FALSE)$/i.test(t[4]))return()=>t[4].toUpperCase()==='TRUE';throw eN}
const e=E(1);i++;return e}
function U(){if(op('-')){i++;return mkB('-',()=>0,U())}
let a=prim();while(op('%')){i++;a=mkB('/',a,()=>100)}return a}
function E(p){let a=U();while(lv(ts[i]?.[5])>=p){const o=ts[i++][5];a=mkB(o,a,E(lv(o)+1))}return a}
return E(1)}
function mkB(o,l,r){return()=>{const a=l(),b=r();
if(o==='&')return toS(a)+toS(b);
if(lv(o)===1){const d=CV(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}
const x=toN(a),y=toN(b);
if(o==='/'&&y===0)throw eD;
if(o==='^'&&x===0&&y<=0)throw y===0?eU:eD;
const v=o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:o==='/'?x/y:Math.pow(x,y);
return isFinite(v)?v:eU}}
for(const ln of text.split('\n')){if(!ln)continue;
const[ref,s]=ln.split('\t'),[c,r]=rp(ref),x={};
if(s[0]==='='){x.a=parse(s.slice(1));x.f=ref;x.e=RFS}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(K(c,r),x)}
const reach=(k,y,sn)=>y===k||(!sn.has(y)&&sn.add(y)&&(C.get(y)?.e??[]).some(z=>reach(k,z,sn)));
const cc=new Set();
for(const[k,x]of C)if(x.e&&x.e.some(y=>reach(k,y,new Set())))cc.add(k);
function get(c,r,s){const k=K(c,r),x=C.get(k);try{
if(!x)return null;if(cc.has(k))throw eC;
if(!('v'in x))try{x.v=x.a()}catch(e){x.v=e}
if(isE(x.v))throw x.v;return x.v}catch(e){if(s)return e;throw e}}
const RL=n=>{const q=n.rng;if(!q)return null;const o=[];
for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r,1));return o};
function lk(v,L,ty){let f=-1;
for(let j=0;j<L.length;j++){const x=L[j];if(x===null||isE(x)||rk(x)!==rk(v))continue;
const d=CV(x,v);
if(ty===0){if(d===0)return j}else{if(d*ty>0)break;f=j}}
return f}
function call(name,as){
switch(name){
case'SUM':case'AVERAGE':case'MIN':case'MAX':case'COUNT':{const ns=[];let cn=0;
for(const a of as){const L=RL(a);
if(L)for(const v of L){if(typeof v==='number'){ns.push(v);cn++}else if(isE(v)&&name!=='COUNT')throw v}
else if(name==='COUNT'){let v;try{v=a()}catch{v=null}
cn+=typeof v==='number'||typeof v==='boolean'?1:typeof v==='string'?+NT.test(v.trim()):0}
else ns.push(toN(a()))}
if(name==='COUNT')return cn;
const s=ns.reduce((p,q)=>p+q,0);
return name==='SUM'?s:name==='AVERAGE'?(!ns.length?eD:s/ns.length):!ns.length?0:(name==='MIN'?Math.min:Math.max)(...ns)}
case'IF':return toB(as[0]())?as[1]():as[2]?as[2]():false;
case'VLOOKUP':{const v=as[0]();if(v===null)throw eA;
const q=as[1].rng;if(!q)throw eV;
const col=toI(as[2]());
const ap=as.length<4||toB(as[3]());
const Wd=q[2]-q[0]+1;if(col<1)throw eV;if(col>Wd)throw eR;
const fc=RL(as[1]).filter((_,j)=>j%Wd===0);
const h=lk(v,fc,ap?1:0);return h<0?eA:get(q[0]+col-1,q[1]+h)}
case'INDEX':{const q=as[0].rng;if(!q)throw eV;
let rw=toI(as[1]()),cl=1;
if(as.length===3)cl=toI(as[2]());else if(q[1]===q[3]&&q[2]>q[0]){cl=rw;rw=1}
if(rw<1||cl<1)throw eV;
return rw>q[3]-q[1]+1||cl>q[2]-q[0]+1?eR:get(q[0]+cl-1,q[1]+rw-1)}
case'MATCH':{const v=as[0]();if(v===null)throw eA;
const q=as[1].rng;if(!q)throw eV;
let ty=1;if(as.length===3)ty=Math.sign(toI(as[2]()));
const h=lk(v,RL(as[1]),ty);return h<0?eA:h+1}
case'CONCAT':{let s='';
for(const a of as){const L=RL(a);for(const v of L??[a()])s+=toS(v)}
return s}
case'LEFT':case'RIGHT':case'LEN':{const t=toS(as[0]());
if(name==='LEN')return t.length;
let n=1;if(as.length===2)n=toI(as[1]());
return n<0?eV:name==='LEFT'?t.slice(0,n):n===0?'':t.slice(-n)}
case'DATE':{const y=toI(as[0]()),mo=toI(as[1]()),d=toI(as[2]());
if(y<1900||y>9999)throw eU;
const tt=y*12+mo-1,s=Date.UTC(fl(tt/12),tt%12,1)/864e5+25569+d-1;
return s<61||s>2958465?eU:s}
case'YEAR':case'MONTH':case'DAY':{const s=fl(toN(as[0]()));if(s<61||s>2958465)throw eU;
const dt=new Date((s-25569)*864e5);return[dt.getUTCFullYear(),dt.getUTCMonth()+1,dt.getUTCDate()]['YEAR MONTH DAY'.split(' ').indexOf(name)]}
default:throw eN}}
const fmt=v=>isE(v)?v.$:v===null?'0':typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):String(v);
let out='';for(const[k,x]of C)if(x.a)out+=`${x.f}\t${fmt(get(k%32,fl(k/32),1))}\n`;
return out}
for(const id of fs.readdirSync(I))fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',book(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
