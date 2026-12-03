import fs from'node:fs'
const{MAKEFUN_INPUT_DIR:ip='/input',MAKEFUN_OUTPUT_DIR:op='/output'}=process.env
const j=e=>{throw e}
const[V,R,N,A,U,C,D]=['DIV/0!','VALUE!','REF!','NAME?','N/A','NUM!','CIRC!'].map(e=>({e:'#'+e}))
const i=v=>v&&v.e
const p=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const X=Math
let gm
const g=v=>v==null?0:typeof v=='string'?(gm=/^\s*([+-]?[\d.]+)\s*(%?)\s*$/.exec(v))?gm[2]?+gm[1]/100:+gm[1]:j(R):+v
const y=v=>v==null?'':v.e?j(v):typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15))
const b=v=>v==null?false:typeof v=='boolean'?v:v.e?j(v):typeof v=='number'?!!v:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:j(R)
const s=v=>v===+v?0:typeof v=='string'?1:2
const c=(a,b)=>{let e=i(a)||i(b);if(e)j(e);a??=[0,'',false][s(b)];b??=[0,'',false][s(a)];let d=s(a)-s(b);if(d)return d;if(s(a)==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const f=v=>isFinite(v)?v:j(C)
const x=/\s*(?:([\d.]+)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9])|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
let w,u
const nx=()=>x.exec(w)
const bn=(o,a,b)=>o=='&'?'y('+a+')+y('+b+')':o=='/'?'qd('+a+','+b+')':o=='^'?'qp('+a+','+b+')':'=<>'.includes(o[0])?'c('+a+','+b+')'+(o=='='?'==':o=='<>'?'!=':o)+'0':'g('+a+')'+o+'g('+b+')'
function ps(b){
let l=pr()
while(u&&u[5]=='%'){u=nx();l='g('+l+')/100'}
for(;;){
let o=u&&u[5]
if(!o)break
let a='=<>'.includes(o[0])?1:o=='&'?2:o=='+'||o=='-'?3:o=='*'||o=='/'?4:o=='^'?5:0
if(a<=b)break
u=nx()
let q=ps(a)
l=bn(o,l,q)
}
return l
}
function pr(){
let v=u
if(v[5]=='-'||v[5]=='+'){u=nx();let q=pr();return(v[5]=='-'?'-':'')+'g('+q+')'}
if(v[5]=='('){u=nx();let q=ps(0);u=nx();return q}
if(v[1]){u=nx();return v[1]}
if(v[2]){u=nx();return v[2]}
if(v[3]){
let a=v[3].replace(/\$/g,'').split(':'),f=p(a[0]),s
if(a[1]){let g2=p(a[1]);s='({r:['+[X.min(f[0],g2[0]),X.min(f[1],g2[1]),X.max(f[0],g2[0]),X.max(f[1],g2[1])]+']})'}else s='gt('+f[0]+','+f[1]+')'
u=nx();return s
}
if(v[4]){
let w=v[4].toUpperCase()
if(w=='TRUE'||w=='FALSE'){u=nx();return w=='TRUE'?'true':'false'}
u=nx()
if(u&&u[5]=='('){
let a=[]
u=nx()
if(!(u&&u[5]==')')){
for(;;){
a.push(ps(0))
if(u&&u[5]==','){u=nx();continue}
break
}
}
u=nx()
if(!/^(SUM|AVERAGE|MIN|MAX|COUNT|VLOOKUP|INDEX|MATCH|CONCAT|LEFT|RIGHT|LEN|DATE|YEAR|MONTH|DAY|IF)$/.test(w))return j(A)
if(w=='IF')return '(b('+a[0]+')?'+a[1]+':'+(a[2]??'false')+')'
return w+'('+a.join(',')+')'
}
return j(A)
}
return j(A)
}
function E(s0){
w=s0;x.lastIndex=0
u=nx()
let q=ps(0)
if(u)return j(R)
return q
}
function W(wb){
const cl=[],fl=[]
const k=n=>n&&n.r
const vl=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){try{o.push(gt(c,r))}catch(e){o.push(e)}}return o}
const nu=a=>a.flatMap(n=>k(n)?vl(k(n)):[g(n)]).filter(v=>i(v)?j(v):v===+v)
const lk=(v,l,t)=>{let f=-1;for(let n=0;n<l.length;n++){let x=l[n];if(x==null||i(x)||s(x)-s(v))continue;let o=c(x,v);if(!t){if(!o)return n}else if(o*t<=0)f=n;else break}return f}
const tr=x=>X.trunc(g(x)),sm=a=>a.reduce((s,v)=>s+v,0)
const mx=(a,f)=>{let x=nu(a);return x.length?f(...x):0}
function ct(a,l){let t=y(a[0]);let n=a.length-1?tr(a[1]):1;if(n<0)j(R);return l?t.slice(0,n):n?t.slice(-n):''}
function dp(a,k){let n=tr(a[0]);if(n<61||n>2958465)j(C);return+new Date((n-25569)*864e5).toISOString().slice(0,10).split('-')[k]}
const qd=(a,b)=>{let y=g(b);return y?f(g(a)/y):V}
const qp=(a,b)=>{let x=g(a),y=g(b);if(!x)return y<0?V:y?0:C;let p=x**y;return p!=p?C:f(p)}
function gt(c,r){
let y=cl[r*32+c]
if(!y)return null
if(y.v!==undefined){if(y.v&&y.v.e)j(y.v);return y.v}
if(y.s)return j(D)
y.s=1
try{y.v=y.f()}catch(e){y.v=e}
y.s=0
if(y.v&&y.v.e)j(y.v)
return y.v
}
const COUNT=(...a)=>{let n=0;for(let x of a){let q=k(x);if(q)for(let v of vl(q))v===+v&&n++;else if(x===+x||typeof x=='boolean'||typeof x=='string'&&x==+x)n++}return n},CONCAT=(...a)=>a.flatMap(x=>k(x)?vl(k(x)):[x]).map(y).join(''),SUM=(...a)=>f(sm(nu(a))),AVERAGE=(...a)=>{let x=nu(a);return f(sm(x)/(x.length||j(V)))},MIN=(...a)=>mx(a,X.min),MAX=(...a)=>mx(a,X.max),VLOOKUP=(...a)=>{let v=a[0];if(i(v))j(v);if(v==null)j(U);let q=k(a[1]);if(!q)j(R);let c=tr(a[2]);let y=a.length-3?b(a[3]):1;if(c<1)j(R);if(c-1>q[2]-q[0])j(N);let n=lk(v,vl([q[0],q[1],q[0],q[3]]),y?1:0);if(n<0)j(U);return gt(q[0]+c-1,q[1]+n)},INDEX=(...a)=>{let q=k(a[0]);if(!q)j(R);let r=tr(a[1]),c=1;if(a[2]!=null)c=tr(a[2]);else if(q[1]==q[3]&&q[2]-q[0]){c=r;r=1}if(r<1||c<1)j(R);if(r-1>q[3]-q[1]||c-1>q[2]-q[0])j(N);return gt(q[0]+c-1,q[1]+r-1)},MATCH=(...a)=>{let v=a[0];if(i(v))j(v);if(v==null)j(U);let q=k(a[1]);if(!q)j(R);let t=a[2]==null?1:X.sign(tr(a[2]));if(q[1]-q[3]&&q[0]-q[2])j(U);let n=lk(v,vl(q),t);if(n<0)j(U);return n+1},LEFT=(...a)=>ct(a,1),RIGHT=(...a)=>ct(a,0),LEN=(...a)=>y(a[0]).length,DATE=(...a)=>{let y=a.map(tr);if(y[0]<1900||y[0]>9999)j(C);let s=Date.UTC(y[0],y[1]-1,y[2])/864e5+25569;if(s<61||s>2958465)j(C);return s},YEAR=(...a)=>dp(a,0),MONTH=(...a)=>dp(a,1),DAY=(...a)=>dp(a,2)
const fm=v=>v==null?'':v.e?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(v==0?0:v)
for(let li of wb.split('\n')){
if(!li)continue
let[rk,cx]=li.split('\t'),[co,rw]=p(rk),en={}
if(cx[0]=='='){en.f=()=>eval(E(cx.slice(1)));en.rf=rk;fl.push(en)}
else en.v=cx==''?null:cx[0]=="'"?cx.slice(1):cx=='TRUE'||cx=='FALSE'?cx=='TRUE':/^-?\d+(\.\d+)?$/.test(cx)?+cx:cx
cl[rw*32+co]=en
}
let o=''
for(let y of fl){let v;try{v=y.f()}catch(e){v=e}o+=y.rf+'\t'+fm(v)+'\n'}
return o
}
for(let dn of fs.readdirSync(ip)){
let tx=fs.readFileSync(ip+'/'+dn+'/workbook.txt','utf8')
let ot=W(tx)
fs.mkdirSync(op+'/'+dn,{recursive:true})
fs.writeFileSync(op+'/'+dn+'/values.txt',ot)
}
