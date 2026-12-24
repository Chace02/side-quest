// The lands: how they are laid out. The same seed always makes the same land, on every phone.
export const CELL=3,N=72,SIZE=N*CELL;
export const seeded=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),s|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};
const KEEP=['keep','library','hall'];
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
 m.hash={};for(const s of m.solids){const h=(s.x>>3)+','+(s.z>>3);(m.hash[h]=m.hash[h]||[]).push(s)}
 return m}
export function flood(g,sx,sy){const D=new Int16Array(N*N).fill(-1),q=[sy*N+sx];D[q[0]]=0;for(let h=0;h<q.length;h++){const c=q[h],x=c%N,y=c/N|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,i=Y*N+X;if(X>=0&&Y>=0&&X<N&&Y<N&&g[i]&&D[i]<0){D[i]=D[c]+1;q.push(i)}}}return D}
// 0 is solid, 1 is open, and the walkable edge is the smooth line at one half
export function field(m,x,z){const u=x/CELL+N/2-.5,v=z/CELL+N/2-.5,i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,g=(X,Y)=>X>=0&&Y>=0&&X<N&&Y<N?m.g[Y*N+X]:0;return(g(i,j)*(1-a)+g(i+1,j)*a)*(1-b)+(g(i,j+1)*(1-a)+g(i+1,j+1)*a)*b}
export const cellOf=(x,z)=>[Math.floor(x/CELL+N/2),Math.floor(z/CELL+N/2)];
// Keeps a body out of banks, walls and trunks, and lets it slide along them
export function settle(m,o,rad=.4){for(let i=0;i<6;i++){const f=field(m,o.x,o.z);if(f>=.55)break;const e=.35,gx=field(m,o.x+e,o.z)-field(m,o.x-e,o.z),gz=field(m,o.x,o.z+e)-field(m,o.x,o.z-e),l=Math.hypot(gx,gz);if(l<1e-4){if(o.lx!=null){o.x=o.lx;o.z=o.lz}break}const s=Math.min(.5,(.56-f)*1.6+.02);o.x+=gx/l*s;o.z+=gz/l*s}
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const s of m.hash[((o.x>>3)+a)+','+((o.z>>3)+b)]||[]){const dx=o.x-s.x,dz=o.z-s.z,q=Math.hypot(dx,dz),w=s.r+rad;if(q<w){const k=q||1;o.x=s.x+dx/k*w;o.z=s.z+dz/k*w}}
 if(field(m,o.x,o.z)>=.5){o.lx=o.x;o.lz=o.z}}
export function sees(m,a,b){const d=Math.hypot(a.x-b.x,a.z-b.z),n=Math.ceil(d/1.2);for(let i=1;i<n;i++)if(field(m,a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n)<.4)return false;return true}
export function height(m,x,z){if(m.wall)return 0;const f=field(m,x,z),n=Math.sin(x*.06+m.seed)*Math.cos(z*.05)*.7+Math.sin(x*.13-z*.11)*.28,bank=f<.62?Math.min(1,(.62-f)/.55):0;return n+bank*bank*(3-2*bank)*2.9}
