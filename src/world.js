// The lands: how they are laid out. The same seed always makes the same land, on every phone.
export const CELL=3,N=72,SIZE=N*CELL;
export const seeded=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),s|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};
const KEEP=['keep','library','hall'];
// Lone things out in the open: model, how much ground it really covers, and how big to draw it
export const LONE={wood:[['rock_A',0,0],['tree_dead_medium',.36,1.5],['gravestone',.62,.92],['rock_B',0,0]],abbey:[['gravestone',.62,.92],['grave_A',.8,.8],['grave_B',.8,.8],['gravemarker_A',.36,1.1],['rock_A',0,0],['shrine_candles',.55,1]],keep:[['barrel_large',.72,.8],['box_stacked',.92,.5],['rock_A',0,0],['keg_decorated',.9,.52]],library:[['shelf_small_candles',.45,1],['table_medium_decorated_A',.85,.82],['rock_B',0,0],['barrel_large',.72,.8]],orchard:[['tree_dead_small',.32,1.5],['barrel_large',.72,.8],['rock_B',0,0],['post_skull',.3,1.1]],hall:[['pillar_decorated',.85,.75],['column',.42,1.15],['barrel_large',.72,.8]]};
export function makeLand(k,seed){for(let i=0;i<40;i++){const m=attempt(k,seed+i*7919);if(m)return m}throw Error('no land')}
function attempt(k,seed){const r=seeded(seed),wall=KEEP.includes(k),g=new Uint8Array(N*N),at=(x,y)=>x>=0&&y>=0&&x<N&&y<N?g[y*N+x]:0;
 // rooms: the first fire is in the south, the lord in the north, towards the sun
 const R=[{x:N/2|0,y:N-8,r:3.4},{x:(N/2|0)+Math.round((r()-.5)*22),y:9,r:5.4}];
 for(let t=0;t<900&&R.length<20;t++){const p={x:6+r()*(N-12)|0,y:6+r()*(N-12)|0,r:3.1+r()*2.5};if(p.y<17&&Math.abs(p.x-R[1].x)<15)continue;if(R.every(q=>Math.hypot(q.x-p.x,q.y-p.y)>10.6))R.push(p)}
 if(R.length<19)return null;const d=(a,b)=>Math.hypot(R[a].x-R[b].x,R[a].y-R[b].y),E=[],has=(a,b)=>E.some(e=>e[0]==a&&e[1]==b||e[0]==b&&e[1]==a);
 // everything but the lord is joined up, with loops, and the lord has exactly one way in
 const inn=[0],out=R.map((_,i)=>i).filter(i=>i>1);while(out.length){let b=null;for(const a of inn)for(const c of out){const q=d(a,c);if(!b||q<b[2])b=[a,c,q]}E.push(b.slice(0,2));inn.push(b[1]);out.splice(out.indexOf(b[1]),1)}
 for(let a=0;a<R.length;a++)if(a!=1){const nb=R.map((_,i)=>i).filter(i=>i!=a&&i!=1).sort((x,y)=>d(a,x)-d(a,y)).slice(0,3);for(const c of nb)if(!has(a,c)&&r()<.5&&d(a,c)<21)E.push([a,c])}
 const gate=R.map((_,i)=>i).filter(i=>i>1).sort((a,b)=>d(1,a)-d(1,b))[0];E.push([gate,1]);
 const dig=(x,y,rad)=>{for(let j=Math.floor(y-rad-1);j<=y+rad+1;j++)for(let i=Math.floor(x-rad-1);i<=x+rad+1;i++)if(i>1&&j>1&&i<N-2&&j<N-2){const q=wall?Math.max(Math.abs(i-x),Math.abs(j-y)):Math.hypot(i-x,j-y)+Math.sin(i*1.7+j*.9+seed)*.55;if(q<=rad)g[j*N+i]=1}};
 for(const[a,b]of E){const A=R[a],B=R[b],L=d(a,b),w=b==1?1.35:1.5+r()*1.2,ph=r()*6,am=b==1?0:wall?0:1.6+r()*1.8;if(wall&&b!=1){const f=r()<.5,cx=f?B.x:A.x,cy=f?A.y:B.y;for(let t=0;t<=1;t+=.5/L){dig(A.x+(cx-A.x)*t,A.y+(cy-A.y)*t,w);dig(cx+(B.x-cx)*t,cy+(B.y-cy)*t,w)}}else for(let t=0;t<=1;t+=.4/L){const s=Math.sin(t*Math.PI)*Math.sin(t*5+ph)*am;dig(A.x+(B.x-A.x)*t+(B.y-A.y)/L*s,A.y+(B.y-A.y)*t-(B.x-A.x)/L*s,w)}}
 R.forEach(q=>dig(q.x,q.y,q.r));
 // the ring around the lord's ground stays shut except for the one way in
 const L1=R[1],G=R[gate],ga=Math.atan2(G.y-L1.y,G.x-L1.x);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const q=Math.hypot(x-L1.x,y-L1.y);let a=Math.atan2(y-L1.y,x-L1.x)-ga;a=Math.atan2(Math.sin(a),Math.cos(a));if(q>L1.r+.4&&q<L1.r+3.2&&Math.abs(a*q)>1.7)g[y*N+x]=0;if(q<=L1.r)g[y*N+x]=1}
 // how far everything is on foot from the first fire
 const D=flood(g,R[0].x,R[0].y);if(R.some(q=>D[q.y*N+q.x]<0))return null;const far=R.map((q,i)=>[D[q.y*N+q.x],i]).filter(q=>q[1]>1&&q[1]!=gate).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);
 const T=R.map(()=>'wild');T[0]='camp0';T[1]='lord';T[gate]='camp2';const c1=far[Math.floor(far.length*.42)];T[c1]='camp1';const free=far.filter(i=>i!=c1&&i!=far[0]);
 // three dusk lamps, as far from each other as possible
 const lamps=[];for(let n=0;n<3;n++){const b=free.filter(i=>T[i]=='wild').sort((a,b)=>score(b)-score(a))[0];T[b]='lamp'+n;lamps.push(b)}function score(i){return Math.min(D[R[i].y*N+R[i].x],...lamps.map(l=>d(i,l)*1.6),d(i,gate)*1.2+6)}
 const rest=far.filter(i=>T[i]=='wild');for(let i=rest.length-1;i>0;i--){const j=r()*(i+1)|0;[rest[i],rest[j]]=[rest[j],rest[i]]}['ev0','ev1','ev2','ev3','ev4','trader','prom0','prom1','ruin0','ruin1'].forEach((t,i)=>{if(rest[i]!=null)T[rest[i]]=t});if(rest.length<10)return null;
 const m={k,seed,g,wall,rooms:R,types:T,edges:E,gate,D};const wx=c=>(c+.5-N/2)*CELL;m.w=(x,y)=>[wx(x),wx(y)];
 m.spots={};R.forEach((q,i)=>{const[x,z]=m.w(q.x,q.y);m.spots[T[i]=='wild'?'wild'+i:T[i]]={x,z,r:q.r*CELL,i}});
 {const a=ga,rr=L1.r+1.2;m.mist={x:wx(L1.x+Math.cos(a)*rr),z:wx(L1.y+Math.sin(a)*rr),a}}
 // small things to find: chests in corners, plants anywhere off the main tracks
 const cells=[];for(let y=3;y<N-3;y++)for(let x=3;x<N-3;x++)if(at(x,y)&&Math.hypot(x-L1.x,y-L1.y)>L1.r+3)cells.push([x,y]);const clear=(x,y,q)=>R.every((o,i)=>!/camp|lord|lamp|ev|trader|prom/.test(T[i])||Math.hypot(o.x-x,o.y-y)>q);
 const edge=(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>!at(x+a,y+b)).length;const pickN=(n,f,min)=>{const o=[];for(let t=0;t<3000&&o.length<n;t++){const c=cells[r()*cells.length|0];if(f(c)&&o.every(q=>Math.hypot(q[0]-c[0],q[1]-c[1])>min))o.push(c)}return o};
 const nooks=pickN(5,c=>edge(...c)>=2&&clear(c[0],c[1],4),12);m.chests=nooks.map((c,i)=>{const[x,z]=m.w(...c);return{id:'chest'+i,x,z}});
 m.herbs=pickN(16,c=>edge(...c)>=1&&clear(c[0],c[1],2.4),5).map((c,i)=>{const[x,z]=m.w(...c);return{id:'herb'+i,x,z,k:['herb','herb','wax','bone','thread','iron'][r()*6|0]}});
 // who stands where. n: how many, big: a warden
 m.packs=[];R.forEach((q,i)=>{const[x,z]=m.w(q.x,q.y),t=T[i],p=(n,big=0)=>m.packs.push({x,z,n,big,at:t,s:r()});if(/lamp/.test(t))p(2,1);else if(/ruin/.test(t))p(1+(r()<.5),1);else if(t=='wild')p(3+(r()<.4));else if(/ev|prom/.test(t)&&r()<.6)p(1+(r()<.4))});
 for(const c of pickN(11,c=>clear(c[0],c[1],5)&&D[c[1]*N+c[0]]>9,7)){const[x,z]=m.w(...c);m.packs.push({x,z,n:1+(r()<.35),big:0,at:'road',s:r()})}
 // lone things standing in the open: something to walk around, and to hide behind
 m.solids=[];for(const c of pickN(70,c=>edge(...c)==0&&clear(c[0],c[1],2.6),3)){const[x,z]=m.w(...c);m.solids.push({x:x+(r()-.5)*1.6,z:z+(r()-.5)*1.6,r:.55+r()*.3,s:r()})}
 const L0=m.spots.lord,q2=seeded(seed^0x5bd1),apart=(x,z,w,l)=>l.every(o=>Math.hypot(o.x-x,o.z-z)>w);
 const spots=Object.entries(m.spots).filter(([k])=>/camp|lord|lamp|ev|trader|prom/.test(k)).map(e=>e[1]),small=[...m.chests,...m.herbs];
 m.solids=m.solids.filter(s=>apart(s.x,s.z,s.r+2.2,small)&&apart(s.x,s.z,s.r+3.6,spots)&&apart(s.x,s.z,s.r+2.2,m.packs));
 for(const s of m.solids){const l=LONE[k],[n,w,q]=l[Math.min(l.length-1,s.s*l.length|0)];s.n=n;s.q=q||s.r*1.45*1.1;s.r=w||s.r*1.45;s.a=s.s*40}
 // small trunks by the wayside: a few of the lone things turn out to be worth opening
 let tn=0;m.solids=m.solids.filter(s=>{if(tn<5&&s.s<.5&&apart(s.x,s.z,14,m.chests)){m.chests.push({id:'trunk'+tn++,x:s.x,z:s.z,small:1});return false}return true});
 // odds and ends near where the sleepless gather
 m.packs.forEach((p,i)=>{if(p.at=='road'||/ev|prom/.test(p.at))return;for(let j=0;j<2;j++){const a=q2()*6.28,q=4.5+q2()*3.5,x=p.x+Math.cos(a)*q,z=p.z+Math.sin(a)*q;if(field(m,x,z)>.92&&apart(x,z,1.7,m.solids)&&apart(x,z,2.4,[...m.herbs,...m.chests])&&apart(x,z,4,spots))m.herbs.push({id:'bit'+i+'_'+j,x,z,k:{wood:'bone',abbey:'wax',keep:'iron',library:'wax',orchard:'bone',hall:'gl'}[k],bit:1})}});
 more(m,seed,R,T);
 m.chests.forEach(c=>m.solids.push({x:c.x,z:c.z,r:c.small?.45:.55,s:0,id:c.id,own:1}));for(const[k,s]of Object.entries(m.spots)){const w=/camp/.test(k)?.62:/lamp/.test(k)?.3:/ev/.test(k)?.8:/trader/.test(k)?1:/prom/.test(k)?.7:0;if(w)m.solids.push({x:s.x,z:s.z,r:w,s:0,id:k,own:1})}
 return finish(m)}
function finish(m){m.gone=new Set();m.hash={};for(const s of m.solids){const h=(s.x>>3)+','+(s.z>>3);(m.hash[h]=m.hash[h]||[]).push(s)}
 // where bodies may plan to walk: shut gates and false walls count as solid until somebody opens them
 m.nav=m.g.slice();for(const v of[...m.veils,...m.gates])m.nav[v.c]=0;m.clear=id=>{m.gone.add(id);const v=[...m.veils,...m.gates].find(v=>v.id==id);if(v)m.nav[v.c]=1};return m}
// ---------- the second look: hidden dens behind false walls, shortcuts barred from one side, places where something is waiting.
// All of it comes from dice of its own, so lands that people are already walking through keep their shape.
function more(m,seed,R,T){const q=seeded(seed^0x2f6e2b1),g=m.g,at=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&g[y*N+x],L1=R[1];m.veils=[];m.gates=[];m.ambs=[];m.sec=new Uint8Array(N*N);
 const far=new Float32Array(N*N),mark=()=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++){let d=9;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++)if(at(x+i,y+j))d=Math.min(d,Math.hypot(i,j));far[y*N+x]=d}};mark();
 const D4=[[1,0],[-1,0],[0,1],[0,-1]],spots=R.map((r,i)=>[r.x,r.y,T[i]]).filter(s=>s[2]!='wild'&&!/ruin/.test(s[2])),offs=(x,y,w)=>spots.every(s=>Math.hypot(s[0]-x,s[1]-y)>w),lordly=(x,y,w)=>Math.hypot(x-L1.x,y-L1.y)<L1.r+w;
 const hollow=(r,max,kind)=>{const l=[],E=Math.ceil(r)+2;for(let y=E;y<N-E;y++)for(let x=E;x<N-E;x++){if(far[y*N+x]<r+1.5||lordly(x,y,r+2.6))continue;for(const[a,b]of D4){let s=Math.floor(r)+1,ok=1;for(;s<r+max+1;s++){const X=x+a*s,Y=y+b*s;if(X<2||Y<2||X>N-3||Y>N-3){ok=0;break}if(at(X,Y))break;if(at(X+b,Y+a)||at(X-b,Y-a)){ok=0;break}}if(!ok||s>=r+max+1||s-r<2)continue;const X=x+a*s,Y=y+b*s,d=m.D[Y*N+X];if(d<7||!at(X+a,Y+b)||lordly(X,Y,4)||!offs(X,Y,2.5))continue;l.push([x,y,a,b,s,(s-r)-q()*3])}}
  if(!l.length)return null;const[x,y,a,b,s]=l.sort((u,v)=>u[5]-v[5])[q()*Math.min(l.length,12)|0],id='veil'+m.veils.length,put=(X,Y)=>{const i=Y*N+X;if(!g[i]){g[i]=1;m.sec[i]=m.veils.length+1}};
  for(let j=-E;j<=E;j++)for(let i=-E;i<=E;i++)if((m.wall?Math.max(Math.abs(i),Math.abs(j)):Math.hypot(i,j)+Math.sin(i*1.9+j)*.25)<=r)put(x+i,y+j);for(let k=0;k<s;k++)put(x+a*k,y+b*k);
  const[wx,wz]=m.w(x+a*(s-1),y+b*(s-1)),[cx,cz]=m.w(x,y);m.veils.push({id,x:wx,z:wz,a:Math.atan2(-a,-b),c:(y+b*(s-1))*N+x+a*(s-1),kind});m.solids.push({x:wx,z:wz,r:1.75,s:0,id,own:1});mark();return{x:cx,z:cz,r:r*CELL,v:id}};
 for(const r of[3.6,3.2,2.9,2.6,2.3]){const h=hollow(r,r>3?6:9,'den');if(h){m.spots.den=h;break}}
 for(let i=0;i<2;i++){const h=hollow(1.5,5,'cache');if(h)m.chests.push({id:'cache'+i,x:h.x,z:h.z,rich:1,v:h.v})}
 // barred gates: a short way back to somewhere you have already been
 {const l=[];for(let y=4;y<N-4;y++)for(let x=4;x<N-4;x++){if(!at(x,y)||m.D[y*N+x]<0||m.sec[y*N+x])continue;for(const[a,b]of[[1,0],[0,1]]){let s=1,ok=1;for(;s<8;s++){const X=x+a*s,Y=y+b*s;if(X>N-4||Y>N-4){ok=0;break}if(at(X,Y))break;if(at(X+b,Y+a)||at(X-b,Y-a)||s>1&&m.sec[Y*N+X]){ok=0;break}}const X=x+a*s,Y=y+b*s;if(!ok||s>=8||s<3||m.sec[Y*N+X])continue;const d0=m.D[y*N+x],d1=m.D[Y*N+X],d=Math.abs(d0-d1);if(d<20||d1<0||lordly(x,y,4)||lordly(X,Y,4)||!offs(x,y,3)||!offs(X,Y,3))continue;l.push([x,y,a,b,s,d0<d1,d+q()*20])}}
  l.sort((u,v)=>v[6]-u[6]);for(const[x,y,a,b,s,near]of l){if(m.gates.length>=2)break;const h=s>>1,X=x+a*h,Y=y+b*h,[wx,wz]=m.w(X,Y);if(m.gates.some(o=>Math.hypot(o.x-wx,o.z-wz)<45)||m.veils.some(o=>Math.hypot(o.x-wx,o.z-wz)<9))continue;let clear=1;for(let k=1;k<s;k++)if(at(x+a*k,y+b*k))clear=0;if(!clear)continue;for(let k=1;k<s;k++)g[(y+b*k)*N+x+a*k]=1;const id='gate'+m.gates.length,f=near?1:-1;m.gates.push({id,x:wx,z:wz,a:Math.atan2(a,b),fx:a*f,fz:b*f,c:Y*N+X});m.solids.push({x:wx,z:wz,r:1.75,s:0,id,own:1})}}
 // the way down, and the places where something waits
 const free=[];for(let y=3;y<N-3;y++)for(let x=3;x<N-3;x++)if(at(x,y)&&!m.sec[y*N+x]&&m.D[y*N+x]>9&&!lordly(x,y,3.5))free.push([x,y]);const things=[...m.chests,...m.herbs],away=(x,z,w,l)=>l.every(o=>Math.hypot(o.x-x,o.z-z)>w),edge=(x,y)=>D4.filter(([a,b])=>!at(x+a,y+b)).length,find=f=>{for(let t=0;t<4000;t++){const c=free[q()*free.length|0],[x,z]=m.w(...c);if(f(c,x,z))return[x,z,c]}return null};
 {const p=find((c,x,z)=>edge(...c)==1&&offs(...c,4)&&away(x,z,4,things)&&away(x,z,4.6,m.solids)&&away(x,z,8,m.packs)&&D4.some(([a,b])=>!at(c[0]+a,c[1]+b)&&at(c[0]-a,c[1]-b)&&at(c[0]-2*a,c[1]-2*b)))||find((c,x,z)=>offs(...c,4)&&away(x,z,4,things)&&away(x,z,3,m.solids));if(p){const[x,z,c]=p,o=D4.find(([a,b])=>!at(c[0]+a,c[1]+b))||[0,-1];m.spots.low={x,z,r:3,a:Math.atan2(-o[0],-o[1])};m.solids.push({x,z,r:1.25,s:0,id:'low',own:1})}}
 for(let i=0;i<3;i++){const p=find((c,x,z)=>edge(...c)==0&&offs(...c,4.2)&&away(x,z,3,things)&&away(x,z,2.6,m.solids)&&away(x,z,13,m.packs.filter(p=>p.at!='road'))&&away(x,z,7,m.packs)&&away(x,z,30,m.ambs)&&(!m.spots.low||Math.hypot(m.spots.low.x-x,m.spots.low.z-z)>9));if(!p)continue;const[x,z,c]=p,a={id:'amb'+i,x,z,s:q()};const F=flood(g,c[0],c[1]),st=free.filter(([X,Y])=>F[Y*N+X]>=8&&F[Y*N+X]<=13&&offs(X,Y,3.5));if(st.length){const[X,Y]=st[q()*st.length|0];[a.lx,a.lz]=m.w(X,Y)}m.ambs.push(a)}}
const AWAY={x:9999,z:9999,r:1};
const bare=(k,g,seed)=>{const wx=c=>(c+.5-N/2)*CELL,m={k,seed,g,wall:k=='low',rooms:[],veils:[],gates:[],ambs:[],sec:new Uint8Array(N*N),packs:[],chests:[],herbs:[],solids:[],traps:[],spots:{},w:(x,y)=>[wx(x),wx(y)],mist:{x:9999,z:9999,a:0}};for(const s of['camp0','camp1','camp2','lamp0','lamp1','lamp2','ev0','ev1','ev2','ev3','ev4','trader','prom0','prom1','ruin0','ruin1','lord'])m.spots[s]={...AWAY};return m};
// Under every land there is somewhere lower. A chain of rooms, traps in between, and a barred door before the end
export function makeLow(th,seed){const r=seeded(seed^0x71c3),g=new Uint8Array(N*N),m=bare('low',g,seed);m.th=th;const dig=(x,y,q)=>{for(let j=Math.ceil(y-q);j<=y+q;j++)for(let i=Math.ceil(x-q);i<=x+q;i++)if(i>1&&j>1&&i<N-2&&j<N-2)g[j*N+i]=1};
 const R=[{x:36,y:64,r:2}];let s=r()<.5?-1:1;for(let i=1;i<=6;i++){const p=R[i-1];let x=p.x+s*(7+r()*5|0);if(x<13||x>58)x=p.x-s*9|0;R.push({x:Math.max(12,Math.min(59,x)),y:i==6?9:64-i*9,r:i==6?4:2+(r()*2|0)});if(r()<.75)s*=-1}
 const line=[],hall=(A,B,w,t)=>{const cx=B.x,cy=A.y;for(let x=Math.min(A.x,cx);x<=Math.max(A.x,cx);x++){dig(x,cy,w);if(t&&Math.abs(x-A.x)>A.r+1&&Math.abs(x-B.x)>1)line.push([x,cy,1,0])}for(let y=Math.min(cy,B.y);y<=Math.max(cy,B.y);y++){dig(cx,y,w);if(t&&Math.abs(y-B.y)>B.r+1&&Math.abs(y-A.y)>1)line.push([cx,y,0,1])}};
 for(let i=1;i<=6;i++)hall(R[i-1],R[i],i==6?0:1,i<6);R.forEach(q=>dig(q.x,q.y,q.r));
 // two rooms to the side: one holds the lever
 const side=[];for(const i of[2,4]){const A=R[i],d=A.x<36?1:-1;for(const f of[d,-d]){const x=A.x+f*(A.r+6);if(x<6||x>N-7)continue;let ok=1;for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++)if(g[(A.y+j)*N+x+k])ok=0;if(!ok)continue;for(let k=0;k<A.r+6;k++)dig(A.x+f*k,A.y,0);dig(x,A.y,1.5);const q={x,y:A.y,r:1};side.push(q);R.push(q);break}}
 const w=q=>m.w(q.x,q.y),set=(k,q,rr)=>{const[x,z]=w(q);m.spots[k]={x,z,r:rr||q.r*CELL}};m.rooms=R;set('exit',R[0]);set('den',R[6],R[6].r*CELL+1.5);const lv=side[0]||{x:R[3].x,y:R[3].y-R[3].r+1};set('lever',lv);m.solids.push({x:m.spots.lever.x,z:m.spots.lever.z,r:.5,s:0,id:'lever',own:1});
 {const B=R[6],A=R[5],y=Math.min(A.y,B.y+B.r+3),[x,z]=m.w(B.x,y);m.gates.push({id:'bar',x,z,a:0,fx:0,fz:1,c:y*N+B.x,lv:1});m.solids.push({x,z,r:1.75,s:0,id:'bar',own:1})}
 for(let i=1;i<=5;i++){const[x,z]=w(R[i]);m.packs.push({x,z,n:1+(r()*2.2|0)+(i>3?1:0),big:0,at:'low',s:r(),t:i})}
 side.forEach((q,i)=>{const[x,z]=w(q);m.chests.push({id:'low'+S0(i),x:x+(i?0:1.6),z:z-1.6,rich:i})});
 // plates in the floor that bite on a beat, and slits in the wall that spit
 const L=line.filter((_,i)=>i%3==1);L.forEach(([x,y,a,b],i)=>{const[X,Z]=m.w(x,y);if(i%4==3)m.traps.push({t:'slit',x:X-b*4.1-0,z:Z-a*4.1,dx:b,dz:a,ph:i*.7});else for(const k of[-1,0,1])if((k+i)%2==0||i%3==0)m.traps.push({t:'spike',x:X+b*k*2.9,z:Z+a*k*2.9,r:1.25,ph:i*.55+(k?1.1:0)})});
 for(let i=1;i<=5;i++){const q=R[i];for(let j=0;j<2;j++){const[x,z]=m.w(q.x+(j?1:-1)*q.r*.8,q.y+(r()<.5?1:-1)*q.r*.8);m.herbs.push({id:'dbit'+i+j,x,z,k:['bone','wax','iron','gl'][r()*4|0],bit:1})}if(q.r>2){const[x,z]=m.w(q.x,q.y);m.solids.push({x,z,r:.85,n:'pillar_decorated',q:.75,a:0,s:0})}}
 for(const p of m.packs){const q=R[p.t];if(q.r>2)p.z+=3.4}m.D=flood(g,36,64);return finish(m)}
const S0=i=>'ch'+i;
// The camp that is yours. It is small to begin with
export function makeHome(){const g=new Uint8Array(N*N),m=bare('home',g,4242),c=N/2|0;for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(Math.hypot(x-c,y-c)+Math.sin(x*1.3+y)*.35<7.4||Math.abs(x-c)<1.6&&y>c&&y<c+14)g[y*N+x]=1;const[x,z]=m.w(c,c);m.spots.hearth={x,z,r:4};m.solids.push({x,z,r:.62,s:0,id:'hearth',own:1});for(const[k,dx,dz,r]of[['smith',-12.5,-6,1],['garden',12.5,-5,0],['road',0,33,0],['ring',0,13,0]]){m.spots[k]={x:x+dx,z:z+dz,r:3};if(r)m.solids.push({x:x+dx,z:z+dz,r,s:0,id:k,own:1})}for(let i=0;i<6;i++){const a=-2.52+i*.376;const s={x:x+Math.sin(a+PI)*0+Math.cos(a)*17,z:z+Math.sin(a)*15.5};m.spots['stone'+i]={...s,r:2};m.solids.push({...s,r:.85,s:0,id:'stone'+i,own:1})}m.D=flood(g,c,c+2);return finish(m)}
const PI=Math.PI;
export function flood(g,sx,sy){const D=new Int16Array(N*N).fill(-1),q=[sy*N+sx];D[q[0]]=0;for(let h=0;h<q.length;h++){const c=q[h],x=c%N,y=c/N|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,i=Y*N+X;if(X>=0&&Y>=0&&X<N&&Y<N&&g[i]&&D[i]<0){D[i]=D[c]+1;q.push(i)}}}return D}
// 0 is solid, 1 is open, and the walkable edge is the smooth line at one half
export function field(m,x,z){const u=x/CELL+N/2-.5,v=z/CELL+N/2-.5,i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,g=(X,Y)=>X>=0&&Y>=0&&X<N&&Y<N?m.g[Y*N+X]:0;return(g(i,j)*(1-a)+g(i+1,j)*a)*(1-b)+(g(i,j+1)*(1-a)+g(i+1,j+1)*a)*b}
export const cellOf=(x,z)=>[Math.floor(x/CELL+N/2),Math.floor(z/CELL+N/2)];
// Keeps a body out of banks, walls and trunks, and lets it slide along them
export function settle(m,o,rad=.4){for(let i=0;i<6;i++){const f=field(m,o.x,o.z);if(f>=.55)break;const e=.35,gx=field(m,o.x+e,o.z)-field(m,o.x-e,o.z),gz=field(m,o.x,o.z+e)-field(m,o.x,o.z-e),l=Math.hypot(gx,gz);if(l<1e-4){if(o.lx!=null){o.x=o.lx;o.z=o.lz}break}const s=Math.min(.5,(.56-f)*1.6+.02);o.x+=gx/l*s;o.z+=gz/l*s}
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const s of m.hash[((o.x>>3)+a)+','+((o.z>>3)+b)]||[]){if(s.own&&m.gone.has(s.id))continue;const dx=o.x-s.x,dz=o.z-s.z,q=Math.hypot(dx,dz),w=s.r+rad;if(q<w){const k=q||1;o.x=s.x+dx/k*w;o.z=s.z+dz/k*w}}
 if(field(m,o.x,o.z)>=.5){o.lx=o.x;o.lz=o.z}}
export function sees(m,a,b){for(const v of m.veils)if(!m.gone.has(v.id)&&Math.hypot(v.x-a.x,v.z-a.z)<14){const dx=b.x-a.x,dz=b.z-a.z,l=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((v.x-a.x)*dx+(v.z-a.z)*dz)/l));if(Math.hypot(a.x+dx*t-v.x,a.z+dz*t-v.z)<1.5)return false}
 const d=Math.hypot(a.x-b.x,a.z-b.z),n=Math.ceil(d/1.2);for(let i=1;i<n;i++)if(field(m,a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n)<.4)return false;return true}
export function height(m,x,z){if(m.wall)return 0;const f=field(m,x,z),n=Math.sin(x*.06+m.seed)*Math.cos(z*.05)*.7+Math.sin(x*.13-z*.11)*.28,bank=f<.62?Math.min(1,(.62-f)/.55):0;return n+bank*bank*(3-2*bank)*2.9}
