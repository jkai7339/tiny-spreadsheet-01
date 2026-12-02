import{readdirSync as a,readFileSync as b,writeFileSync as c,mkdirSync as d}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const E=x=>({e:x}),er=v=>v&&v.e,V='#VALUE!',F=Math.floor,C=s=>s.charCodeAt(0)-64;
function pf(s,S,R){
 const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
 let i=0,t;
 const av=()=>{t=TR.exec(s);i=TR.lastIndex};
 const io=v=>t&&t[5]==v;
 const ex=v=>{if(!io(v))throw 0;av()};
 function bn(n,op){return()=>{let a=n();while(op.includes(t&&t[5])){const o=t[5];av();a=[7,o,a,n()]}return a}}
 function pc(){let a=un();while(io('%')){av();a=[5,a]}return a}
 function un(){if(io('-')||io('+')){const o=t[5];av();return[4,o,un()]}return pr()}
 function pr(){
  if(!t)throw 0;
  if(t[1]!==void 0){const v=+t[1];av();return[0,v]}
  if(t[2]!==void 0){const v=t[2].slice(1,-1).replaceAll('""','"');av();return[0,v]}
  if(t[3]!==void 0){const s=t[3].replaceAll('$','');av();const p=s.split(':');if(p.length<2){const A=C(p[0]),B=+p[0].slice(1),n=[1,A,B,A,B];S.push(n);return n}const x=p[0],y=p[1],A=C(x),B=C(y),u=+x.slice(1),v=+y.slice(1),n=[2,Math.min(A,B),Math.min(u,v),Math.max(A,B),Math.max(u,v)];R.push(n);return n}
  if(t[4]!==void 0){const w=t[4].toUpperCase();av();if(io('(')){av();const g=[];if(!io(')')){g.push(cm());while(io(',')){av();g.push(cm())}}ex(')');return[6,w,g]}return w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[3,w]}
  if(io('(')){av();const g=cm();ex(')');return g}
  throw 0;
 }
 const pw=bn(pc,'^'),mu=bn(pw,'*/'),ad=bn(mu,'+-'),cn=bn(ad,'&'),cm=bn(cn,'<>=<=');
 av();const r=cm();if(t)throw 0;return r;
}
function w(s){
 const m=new Map(),L=[];
 for(const l of s.split('\n')){
  if(!l)continue;
  const[rf,ct]=l.split('\t'),c=C(rf),r=+rf.slice(1),f=ct[0]=='=';
  const S=[],R=[];
  let v=f?void 0:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
  const x={c,r,f,ref:rf,v,a:f?pf(ct.slice(1),S,R):null,S,R};
  m.set(r*32+c,x);
  if(f)L.push(x);
 }
 for(const f of L){const o=[];for(const s of f.S){const g=m.get(s[2]*32+s[1]);if(g&&g.f)o.push(g)}for(const q of f.R)for(const g of L)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.push(g);f.D=o}
 for(const f of L){const v=new Set([f]),t=f.D.slice();while(t.length){const g=t.pop();if(g===f){f.y=1;break}if(v.has(g))continue;v.add(g);for(const u of g.D)t.push(u)}}
 const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(er(v))return v;if(typeof v=='boolean')return v?1:0;const q=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return q?(q[2]=='%'?+q[1]/100:+q[1]):E(V)};
 const T=v=>{if(typeof v=='string')return v;if(v===null)return'';if(er(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+(+v.toPrecision(15))};
 const B=v=>{if(typeof v=='boolean')return v;if(er(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:E(V)};
 const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
 const Q=(a,b)=>{const z=w=>typeof w=='number'?0:typeof w=='string'?'':false;if(a===null)a=b===null?0:z(b);if(b===null)b=z(a);const x=K(a),y=K(b);if(x!=y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return(p>q)-(p<q)}const p=+a,q=+b;return(p>q)-(p<q)};
 const S=(a,b)=>a!==null&&!er(a)&&!er(b)&&K(a)==K(b);
 const G=x=>isFinite(x)?x:E('#NUM!');
 const U=(c,r)=>{const x=m.get(r*32+c);if(!x)return null;if(x.y)return E('#CIRC!');if(!x.f)return x.v;if(x.v==null)x.v=ev(x.a)??0;return x.v};
 const g=n=>n.length>4?n.slice(1):null;
 const h=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(U(c,r));return o};
 const A=a=>{const o=[];for(const y of a){const q=g(y);if(q){for(const v of h(q)){if(er(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(y));if(er(v))return v;o.push(v)}}return o};
 const W=v=>er(v)?v:Math.trunc(v);
 const J=(a,l,k)=>a.length>=l&&a.length<=k;
 const j=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!S(x,v))continue;const o=Q(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
 function sd(a,l){if(!J(a,1,2))return E(V);const t=T(ev(a[0]));if(er(t))return t;const n=a.length==2?W(N(ev(a[1]))):1;if(er(n))return n;if(n<0)return E(V);return l?t.slice(0,n):n==0?'':t.slice(-n)}
 function pt(a,k){if(!J(a,1,1))return E(V);let n=N(ev(a[0]));if(er(n))return n;n=F(n);if(n<61||n>2958465)return E('#NUM!');const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
 const fn={
  SUM:a=>{const x=A(a);return er(x)?x:G(x.reduce((s,v)=>s+v,0))},
  AVERAGE:a=>{const x=A(a);return er(x)?x:x.length?G(x.reduce((s,v)=>s+v,0)/x.length):E('#DIV/0!')},
  MIN:a=>{const x=A(a);return er(x)?x:x.reduce((s,v)=>v<s?v:s,x[0]||0)},
  MAX:a=>{const x=A(a);return er(x)?x:x.reduce((s,v)=>v>s?v:s,x[0]||0)},
  COUNT:a=>{let n=0;for(const y of a){const q=g(y);if(q){for(const v of h(q))if(typeof v=='number')n++;continue}const v=ev(y);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!er(N(v))))n++}return n},
  IF:a=>{if(!J(a,2,3))return E(V);const c=B(ev(a[0]));if(er(c))return c;if(c)return ev(a[1]);return a.length==3?ev(a[2]):false},
  VLOOKUP:a=>{if(!J(a,3,4))return E(V);const v=ev(a[0]);if(er(v))return v;if(v===null)return E('#N/A');const q=g(a[1]);if(!q)return E(V);const col=W(N(ev(a[2])));if(er(col))return col;const ap=a.length==4?B(ev(a[3])):true;if(er(ap))return ap;if(col<1)return E(V);if(col>q[2]-q[0]+1)return E('#REF!');const k=j(v,h([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return E('#N/A');return U(q[0]+col-1,q[1]+k)},
  INDEX:a=>{if(!J(a,2,3))return E(V);const q=g(a[0]);if(!q)return E(V);let row=W(N(ev(a[1])));if(er(row))return row;let col=1;if(a.length==3){col=W(N(ev(a[2])));if(er(col))return col}else if(q[1]==q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return E(V);if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return E('#REF!');return U(q[0]+col-1,q[1]+row-1)},
  MATCH:a=>{if(!J(a,2,3))return E(V);const v=ev(a[0]);if(er(v))return v;if(v===null)return E('#N/A');const q=g(a[1]);if(!q)return E(V);let t=1;if(a.length==3){t=W(N(ev(a[2])));if(er(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E('#N/A');const k=j(v,h(q),t);return k<0?E('#N/A'):k+1},
  CONCAT:a=>{let s='';for(const y of a){const q=g(y);for(const v of q?h(q):[ev(y)]){const t=T(v);if(er(t))return t;s+=t}}return s},
  LEFT:a=>sd(a,true),
  RIGHT:a=>sd(a,false),
  LEN:a=>{if(!J(a,1,1))return E(V);const t=T(ev(a[0]));return er(t)?t:t.length},
  DATE:a=>{if(!J(a,3,3))return E(V);const p=[];for(const y of a){const x=W(N(ev(y)));if(er(x))return x;p.push(x)}if(p[0]<1900||p[0]>9999)return E('#NUM!');const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?E('#NUM!'):s},
  YEAR:a=>pt(a,0),
  MONTH:a=>pt(a,1),
  DAY:a=>pt(a,2),
 };
 function ev(n){
  const k=n[0];
  if(k==0)return n[1];
  if(k==1)return U(n[1],n[2]);
  if(k==2)return E(V);
  if(k==3)return E('#NAME?');
  if(k==4){if(n[1]=='+')return ev(n[2]);const x=N(ev(n[2]));return er(x)?x:x==0?0:-x}
  if(k==5){const x=N(ev(n[1]));return er(x)?x:x/100}
  if(k==6){const f=fn[n[1]];return f?f(n[2]):E('#NAME?')}
  const a=ev(n[2]),b=ev(n[3]),o=n[1];
  if(o=='&'){const s=T(a);if(er(s))return s;const t=T(b);return er(t)?t:s+t}
  if('<>=<='.includes(o)){if(er(a))return a;if(er(b))return b;const p=Q(a,b);return o=='='?p==0:o=='<>'?p!=0:o=='<'?p<0:o=='>'?p>0:o=='<='?p<=0:p>=0}
  const x=N(a);if(er(x))return x;
  const y=N(b);if(er(y))return y;
  if(o=='+')return G(x+y);
  if(o=='-')return G(x-y);
  if(o=='*')return G(x*y);
  if(o=='/')return y==0?E('#DIV/0!'):G(x/y);
  if(x==0&&y==0)return E('#NUM!');
  if(x==0&&y<0)return E('#DIV/0!');
  const p=Math.pow(x,y);
  return p!=p?E('#NUM!'):G(p);
 }
 const fm=v=>er(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(v||0);
 let z='';
 for(const f of L)z+=f.ref+'\t'+fm(U(f.c,f.r))+'\n';
 return z;
}
for(const id of a(I).sort()){d(O+'/'+id,{recursive:true});c(O+'/'+id+'/values.txt',w(b(I+'/'+id+'/workbook.txt','utf8')))}
