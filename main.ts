import f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=e=>({e}),J=v=>v!=null&&typeof v=='object'&&typeof v.e=='string',T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(src){
const t=[];let i=0;
for(const m of src.matchAll(T))t.push(m);
const o=v=>t[i]?.[5]===v;
const B=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const r=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const s=x[3].replace(/\$/g,''),q=s.split(':');
if(q[1]){const a=at(q[0]),b=at(q[1]);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
const a=at(s);return['c',a[0],a[1]]}
if(x[4]){const w=x[4].toUpperCase();
if(!o('('))return['l',w=='TRUE'?true:w=='FALSE'?false:E('#NAME?')];
const a=[];for(i++;!o(')');o(',')&&i++)a.push(C());i++;return['f',w,a]}
const e=C();i++;return e};
const p=()=>{let a=o('-')||o('+')?['n',t[i++][5],p()]:r();for(;o('%');i++)a=['p',a];return a};
const C=B(B(B(B(B(p,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
return C()}
function w(text){
const C=new Map(),R=[];
for(const l of text.split('\n')){
if(!l)continue;
const q=l.split('\t'),s=q[1],a=at(q[0]),x={};
if(s[0]=='='){x.a=P(s.slice(1));R.push(q[0])}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(a[1]*32+a[0],x)}
const get=(c,r)=>{const x=C.get(r*32+c);
if(!x)return null;
if(x.b)return E('#CIRC!');
if(!('v'in x)){x.b=1;x.v=ev(x.a);x.v??=0;x.b=0}
return x.v};
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=(v,g)=>typeof v=='number'?v:v==null?0:J(v)?v:typeof v=='boolean'?(v?1:0):(g=v.match(N))?g[2]?g[1]/100:+g[1]:E('#VALUE!');
const q=v=>v==0?'0':''+(+v.toPrecision(15));
const s=v=>typeof v=='string'?v:v==null?'':J(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):q(v);
const b=(v,u)=>typeof v=='boolean'?v:J(v)?v:v==null?false:typeof v=='number'?v!=0:(u=v.toUpperCase())=='TRUE'||u=='FALSE'?u=='TRUE':E('#VALUE!');
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,t)=>v==null?(typeof t=='number'?0:typeof t=='string'?'':false):v;
const ord=(a,c)=>{a=bl(a,c);c=bl(c,a);const x=rk(a),y=rk(c);if(x!=y)return x-y;if(x==1)a=a.toLowerCase(),c=c.toLowerCase();return(a>c)-(a<c)};
const st=(a,c)=>a!=null&&c!=null&&!J(a)&&!J(c)&&rk(a)==rk(c);
const rc=x=>x[0]=='g'?x.slice(1):x[0]=='c'?[x[1],x[2],x[1],x[2]]:null;
const cl=y=>{const o=[];for(let r=y[1];r<=y[3];r++)for(let c=y[0];c<=y[2];c++)o.push(get(c,r));return o};
const nm=a=>{const o=[];for(const x of a){const y=rc(x);if(y){for(const v of cl(y)){if(J(v))return v;if(typeof v=='number')o.push(v)}}else{const v=n(ev(x));if(J(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let z=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!st(x,v))continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)z=k;else break}return z};
const wh=v=>J(v)?v:Math.trunc(v);
const fn=x=>Number.isFinite(x)?x:E('#NUM!');
const W=a=>wh(n(ev(a)));
const ck=(a,l,h)=>a.length<l||a.length>h;
const sd=(a,l)=>{if(ck(a,1,2))return E('#VALUE!');const t=s(ev(a[0]));if(J(t))return t;const x=a.length==2?W(a[1]):1;if(J(x))return x;if(x<0)return E('#VALUE!');return l?t.slice(0,x):x==0?'':t.slice(-x)};
const pt=(a,k)=>{if(ck(a,1,1))return E('#VALUE!');let x=W(a[0]);if(J(x))return x;if(x<61||x>2958465)return E('#NUM!');const d=new Date((x-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F=Object.create(null);
F.SUM=a=>{const x=nm(a);if(J(x))return x;return fn(x.reduce((p,v)=>p+v,0))};
F.AVERAGE=a=>{const x=nm(a);if(J(x))return x;return x.length?fn(x.reduce((p,v)=>p+v,0)/x.length):E('#DIV/0!')};
F.MIN=a=>{const x=nm(a);return J(x)?x:x.length?Math.min(...x):0};
F.MAX=a=>{const x=nm(a);return J(x)?x:x.length?Math.max(...x):0};
F.COUNT=a=>{let z=0;for(const x of a){const y=rc(x);if(y){for(const v of cl(y))if(typeof v=='number')z++}else{const v=ev(x);if(typeof v=='number')z++;else if(typeof v=='boolean'||typeof v=='string'&&!J(n(v)))z++}}return z};
F.IF=a=>{if(ck(a,2,3))return E('#VALUE!');const c=b(ev(a[0]));if(J(c))return c;if(c)return ev(a[1]);return a.length==3?ev(a[2]):false};
F.VLOOKUP=a=>{if(ck(a,3,4))return E('#VALUE!');const v=ev(a[0]);if(J(v))return v;if(v==null)return E('#N/A');const y=rc(a[1]);if(!y)return E('#VALUE!');const c=W(a[2]);if(J(c))return c;const p=a.length==4?b(ev(a[3])):true;if(J(p))return p;if(c<1)return E('#VALUE!');if(c>y[2]-y[0]+1)return E('#REF!');const k=lk(v,cl([y[0],y[1],y[0],y[3]]),p?1:0);if(k<0)return E('#N/A');return get(y[0]+c-1,y[1]+k)};
F.INDEX=a=>{if(ck(a,2,3))return E('#VALUE!');const y=rc(a[0]);if(!y)return E('#VALUE!');let r=W(a[1]);if(J(r))return r;let c=1;if(a.length==3){c=W(a[2]);if(J(c))return c}else if(y[1]==y[3]&&y[2]>y[0]){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>y[3]-y[1]+1||c>y[2]-y[0]+1)return E('#REF!');return get(y[0]+c-1,y[1]+r-1)};
F.MATCH=a=>{if(ck(a,2,3))return E('#VALUE!');const v=ev(a[0]);if(J(v))return v;if(v==null)return E('#N/A');const y=rc(a[1]);if(!y)return E('#VALUE!');let t=1;if(a.length==3){t=W(a[2]);if(J(t))return t;t=Math.sign(t)}if(y[1]!=y[3]&&y[0]!=y[2])return E('#N/A');const k=lk(v,cl(y),t);return k<0?E('#N/A'):k+1};
F.CONCAT=a=>{let o='';for(const x of a){const y=rc(x);for(const v of y?cl(y):[ev(x)]){const t=s(v);if(J(t))return t;o+=t}}return o};
F.LEFT=a=>sd(a,1);
F.RIGHT=a=>sd(a,0);
F.LEN=a=>{if(ck(a,1,1))return E('#VALUE!');const t=s(ev(a[0]));return J(t)?t:t.length};
F.DATE=a=>{if(ck(a,3,3))return E('#VALUE!');const p=a.map(W);for(const v of p)if(J(v))return v;const[y,mo,d]=p;if(y<1900||y>9999)return E('#NUM!');const s=Date.UTC(y,mo-1,d)/864e5+25569;if(s<61||s>2958465)return E('#NUM!');return s};
for(const[k,i]of[['YEAR',0],['MONTH',1],['DAY',2]])F[k]=a=>pt(a,i);
function ev(x){
const k=x[0];
if(k=='l')return x[1];
if(k=='c')return get(x[1],x[2]);
if(k=='g')return E('#VALUE!');
if(k=='n'){const v=ev(x[2]);if(x[1]=='+')return v;const y=n(v);return J(y)?y:y==0?0:-y}
if(k=='p'){const y=n(ev(x[1]));return J(y)?y:y/100}
if(k=='f'){const z=F[x[1]];return z?z(x[2]):E('#NAME?')}
return bn(x[1],ev(x[2]),ev(x[3]))}
function bn(o,a,c){
if(o=='&'){const x=s(a);if(J(x))return x;const y=s(c);return J(y)?y:x+y}
if('<=>'.includes(o[0])){if(J(a))return a;if(J(c))return c;const r=ord(a,c);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
const x=n(a);if(J(x))return x;const y=n(c);if(J(y))return y;
if(o!='^'){if(o=='/')return y==0?E('#DIV/0!'):fn(x/y);return fn(o=='+'?x+y:o=='-'?x-y:x*y)}
if(x==0&&y==0)return E('#NUM!');
if(x==0&&y<0)return E('#DIV/0!');
const p=x**y;
return Number.isNaN(p)?E('#NUM!'):fn(p)}
const fm=v=>J(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':''+(v==0?0:v);
return R.map(r=>{const a=at(r);return r+'\t'+fm(get(a[0],a[1]))+'\n'}).join('')}
for(const id of f.readdirSync(I).sort()){
const p=O+'/'+id;f.mkdirSync(p,{recursive:true});
f.writeFileSync(p+'/values.txt',w(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
