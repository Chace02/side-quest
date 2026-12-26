// Heads, put together from parts: a face, hair, facial hair, something to wear on it, and metal through it.
// Everything ends up as one mesh, so a decorated head costs no more to draw than a plain one.
import * as T from 'three';import {S,K,Y,CP,tube,fuse} from './beasts.js';import {SKIN,HAIR,CLOTH,METAL} from './look.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),PI=Math.PI,sin=Math.sin,cos=Math.cos;let raw=null;export const setRaw=f=>raw=f;
const HAS={knight:'Knight_Head',brute:'Barbarian_Head',archer:'Rogue_Head',witch:'Mage_Head',thief:'Rogue_Head_Hooded'},heads={},SRC=['knight','brute','archer','witch'];
const head=k=>heads[k]||(heads[k]=raw(k,HAS[k]));
// Lift the triangles that pass a test out of a model, and maybe move their corners on the way
const cut=(k,test,move)=>{const h=head(k),map=new Map(),P=[],I=[],v=V(0,0,0);for(let t=0;t<h.idx.length;t+=3){const a=h.idx.slice(t,t+3),z=h.uvk[a[0]],c=[0,1,2].map(d=>(h.pos[a[0]*3+d]+h.pos[a[1]*3+d]+h.pos[a[2]*3+d])/3);if(!test(z,c,browOf(k).has(t)))continue;for(const i of a){if(!map.has(i)){map.set(i,P.length/3);v.set(h.pos[i*3],h.pos[i*3+1],h.pos[i*3+2]);move?.(v);P.push(v.x,v.y,v.z)}I.push(map.get(i))}}
 // corners that share a place share a normal, so nothing looks folded out of paper
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const n=g.attributes.normal,by=new Map(),key=i=>[0,1,2].map(d=>P[i*3+d].toFixed(3)).join();for(let i=0;i<P.length/3;i++){const q=by.get(key(i))||[];q.push(i);by.set(key(i),q)}for(const l of by.values())if(l.length>1){const ns=l.map(i=>V(n.getX(i),n.getY(i),n.getZ(i)));l.forEach((i,j)=>{const s=V(0,0,0);ns.forEach(o=>{if(o.dot(ns[j])>.55)s.add(o)});s.normalize();n.setXYZ(i,s.x,s.y,s.z)})}
 g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(P.length/3*2),2));return g};
const ear=c=>Math.abs(c[0])>.385&&c[1]>.1&&c[1]<.44&&c[2]>-.09&&c[2]<.06;
// Eyebrows are loose pieces: a run of joined hair triangles that all sit in the brow box
const browSet={},browOf=k=>{if(browSet[k])return browSet[k];const h=head(k),id=i=>[0,1,2].map(d=>h.pos[i*3+d].toFixed(3)).join(),up=new Map(),find=a=>{while(up.get(a)!=a)a=up.get(a);return a},ts=[];for(let t=0;t<h.idx.length;t+=3){if(h.uvk[h.idx[t]]!='1,0')continue;const q=[0,1,2].map(j=>id(h.idx[t+j]));q.forEach(a=>up.has(a)||up.set(a,a));up.set(find(q[1]),find(q[0]));up.set(find(q[2]),find(q[0]));ts.push([t,q[0]])}const bad=new Set();for(const a of up.keys()){const[x,y,z]=a.split(',').map(Number);if(y<.38||y>.66||z<.2||Math.abs(x)>.4)bad.add(find(a))}return browSet[k]=new Set(ts.filter(([,a])=>!bad.has(find(a))).map(([t])=>t))};
// the closest spot on bare skin
let tris=null;const onSkin=(v,off)=>{if(!tris){tris=[];for(const k of['knight','brute']){const h=head(k);for(let t=0;t<h.idx.length;t+=3){const a=h.idx.slice(t,t+3).map(i=>V(h.pos[i*3],h.pos[i*3+1],h.pos[i*3+2])),c=[0,1,2].map(d=>(a[0].getComponent(d)+a[1].getComponent(d)+a[2].getComponent(d))/3);if(h.uvk[h.idx[t]]!='0,0'||ear(c)||c[2]>.455&&c[1]>.19&&c[1]<.5)continue;tris.push(new T.Triangle(...a))}}}let b=null,bd=9;const p=V(0,0,0),n=V(0,0,0);for(const t of tris){t.closestPointToPoint(v,p);const d=p.distanceTo(v);if(d<bd){bd=d;b=p.clone();t.getNormal(n)}}return b.addScaledVector(n,off)};
const ray=new T.Ray(),hit=V(0,0,0),front=(x,y)=>{onSkin(V(0,0,1),0);let z=-9;for(const t of tris){ray.origin.set(x,y,2);ray.direction.set(0,0,-1);if(ray.intersectTriangle(t.a,t.b,t.c,false,hit)&&hit.z>z)z=hit.z}return z<0?onSkin(V(x,y,.8),0).z:z},at=(x,y,o=0)=>[x,y,front(x,y)+o];
const two=f=>[-1,1].flatMap(f),mixC=(a,b,t)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString();
const strand=(p,r0,r1,c,n=12)=>tube(p,r0,r1,c,n);
// ---------- hair. top: the part a hat would squash
const hairOf=(k,m)=>cut(k,(z,c,b)=>z=='1,0'&&!b&&!(k=='brute'),m);
const HAIRS=[()=>[],
 c=>[[hairOf('knight'),c]],c=>[[hairOf('archer'),c]],c=>[[hairOf('witch'),c],[cut('witch',z=>z=='1,1'),'#8c3a4a']],
 c=>[[hairOf('knight',v=>v.copy(onSkin(v,.014))),c]],
 c=>[[hairOf('knight',v=>v.lerp(onSkin(v,.02),.7)),c],...curls(c)],
 c=>[[hairOf('knight',v=>v.lerp(onSkin(v,.03),.4)),c],...Array.from({length:46},(_,i)=>{const y=1-(i/45)*1.0,r=Math.sqrt(1-y*y*.98),q=i*2.39996,x=cos(q)*r,z=sin(q)*r,X=x*.42,Y2=.5+y*.4,Z=z*.42-.02;return{top:y>.25,x,y,z,p:K(.15,.42,[X+x*.13,Y2+(y+.35)*.13,Z+(z-.25)*.13],[Math.atan2(z-.3,y+.5),0,-Math.atan2(x,Math.hypot(z-.3,y+.5))],i%3?c:mixC(c,'#ffffff',.08),[.8,1,.8])}}).filter(o=>!(o.z>.35&&o.y<.62)&&!(Math.abs(o.x)>.55&&o.y<.3&&o.z>-.1))],
 c=>[[hairOf('knight',v=>v.copy(onSkin(v,.01))),mixC(c,'#c8987a',.35)],...Array.from({length:11},(_,i)=>{const a=.62-i*.27,h=.42-Math.abs(i-4)*.028;return{top:1,p:K(.105,h,[0,.42+cos(a)*.62,-.02+sin(a)*.6],[a,0,0],c,[.62,1,1.25])}})],
 c=>[[hairOf('knight',v=>v.lerp(onSkin(v,.03),.55)),c],{top:1,p:Y(.1,.12,.09,[0,1.0,-.12],[-.2,0,0],'#8c3a4a')},{top:1,p:S(.17,[0,1.13,-.15],[1,.88,1],c)},{top:1,p:S(.09,[.08,1.22,-.2],1,c)}],
 c=>[[hairOf('knight',v=>v.lerp(onSkin(v,.03),.5)),c],{p:Y(.1,.1,.09,[0,.74,-.5],[1.15,0,0],'#8c3a4a')},{p:strand([[0,.74,-.5],[0,.72,-.68],[.03,.4,-.8],[-.02,.02,-.74],[.02,-.22,-.66]],.15,.05,c,16)},{p:S(.17,[0,.5,-.76],[1,1.7,.8],c)},{p:strand([[.03,.74,-.52],[.1,.62,-.72],[.12,.25,-.78],[.07,-.08,-.7]],.1,.02,mixC(c,'#ffffff',.05),14)},{p:strand([[-.03,.74,-.52],[-.1,.6,-.7],[-.11,.3,-.76],[-.08,.0,-.7]],.1,.02,mixC(c,'#000000',.1),14)}],
 c=>[[hairOf('witch',v=>{if(v.z<-.42)v.copy(onSkin(v,.04))}),c],...two(s=>[...Array.from({length:9},(_,i)=>{const t=i/8;return{p:S(.088-.028*t,[s*(.44+.05*sin(t*3)),.1-t*.6,.1+.3*Math.min(1,t*1.6)],[1,.82,1],i%2?c:mixC(c,'#000000',.12))}}),{p:Y(.055,.055,.06,[s*.46,-.53,.41],0,'#8c3a4a')},{p:K(.05,.14,[s*.46,-.62,.42],[PI,0,0],c)}])],
 c=>[[hairOf('archer',v=>v.lerp(onSkin(v,.03),.55)),mixC(c,'#000000',.22)],...Array.from({length:23},(_,i)=>{const a=PI*.32+i/22*PI*1.36+PI*.5-PI*.5,x=sin(a+PI*.0),z=cos(a),l=.95+((i*7)%5)*.06;return{p:strand([[x*.3,.93,z*.28],[x*.5,.72,z*.5],[x*.55,.35,z*.54],[x*(.54+.02*(i%2)),.93-l,z*.55]],.05,.032,i%3?c:mixC(c,'#000000',.15),10)}})]];
const curls=c=>Array.from({length:84},(_,i)=>{const y=1-(i/83)*1.32,r=Math.sqrt(Math.max(0,1-y*y)),q=i*2.39996,x=cos(q)*r,z=sin(q)*r;return{top:y>.2,p:S(.115+((i*5)%4)*.012,[x*.45,.48+y*.47,z*.45-.03],1,i%4?c:mixC(c,'#ffffff',.07))}}).filter(o=>{const[x,y,z]=o.p[2];return!(z>.12&&y<.74)&&!(Math.abs(x)>.34&&y<.42&&z>-.16)&&y>.1});
// ---------- facial hair
const beardOf=(m,f)=>cut('brute',(z,c,b)=>z=='1,0'&&!b&&(!f||f(c)),m),mid=c=>({p:S(.05,at(0,.195,.02),[1.5,.8,.8],c)}),tash=(c,l=.21,d=.07,w=.045)=>[mid(c),...two(s=>[{p:strand([at(s*.012,.215,.015),at(s*.1,.212,.03),at(s*l,.215-d,.012)],w,.012,c,10)}])],chin=c=>[{p:S(.12,[0,.035,front(0,.05)-.03],[1.05,.62,.5],c)}];
const BEARDS=[()=>[],
 (c,sk)=>[[beardOf(v=>v.copy(onSkin(v,.018))),mixC(sk,c,.3)]],
 c=>[[beardOf(v=>{const b=onSkin(v,.01);v.lerp(b,.62)}),c]],
 c=>[[beardOf(),c]],
 c=>[[beardOf(v=>{const t=Math.max(0,(.13-v.y)/.24),f=Math.min(1,Math.max(0,(v.z-.05)/.3));v.y-=t*.62*f;v.z+=t*.14*f;v.x*=1+(.12*Math.sin(Math.min(1,t)*PI)-.42*Math.min(1,t)**1.5)*f}),c]],
 c=>[[beardOf(),c],...[0,1,2,3,4].map(i=>({p:S(.1-.012*i,[0,-.12-i*.115,.36+.012*i],[1.1,.8,.9],i%2?c:mixC(c,'#000000',.12))})),{p:Y(.052,.052,.07,[0,-.66,.41],0,'#d8a848')},{p:K(.05,.13,[0,-.75,.41],[PI,0,0],c)}],
 c=>[...chin(c),{p:S(.125,[0,-.05,front(0,.05)-.045],[.92,1.15,.5],c)}],
 c=>[...tash(c,.17,.05,.038),{p:S(.045,at(0,.055,.005),[1,.8,.6],c)},...chin(c),{p:K(.118,.27,[0,-.1,front(0,.05)-.03],[PI-.1,0,0],c,[1,1,.5])}],
 c=>tash(c),
 c=>[mid(c),...two(s=>[{p:strand([at(s*.012,.215,.015),at(s*.11,.205,.035),at(s*.21,.19,.03),[s*.29,.215,front(.27,.18)+.03],[s*.315,.27,front(.27,.2)+.04],[s*.28,.295,front(.27,.2)+.055]],.044,.012,c,16)}])],
 c=>[[beardOf(null,x=>Math.abs(x[0])>.19),c]],
 c=>[{p:S(.045,at(0,.07,.004),[.8,1.15,.55],c)}]];
// ---------- on the head. y: how high hair may stay under it
const ring=(r,t,y,c,o={})=>({p:[new T.TorusGeometry(r,t,o.n||10,40),c,[0,y,o.z||0],[PI/2+(o.a||0),0,0],[1,o.d||1,o.h||1]]}),dome=(r,y,c,o={})=>({p:[new T.SphereGeometry(r,24,12,0,PI*2,0,o.cut||PI/2),c,[0,y,o.z||0],[o.a||0,0,0],o.s||1]});
const GOLD='#e0b050',HATP={5:(c1)=>[[cut('thief',z=>z=='1,1'),c1]],
 6:(a,b,m)=>[ring(.485,.022,.7,m,{a:-.08}),{p:S(.045,[0,.665,.5],[1,1.3,.6],'#7fd8ff')}],
 7:()=>[{p:[new T.CylinderGeometry(.5,.47,.17,28,1,true),GOLD,[0,.86,0]]},{p:[new T.CylinderGeometry(.47,.45,.17,28,1,true),'#8a5a20',[0,.86,0],0,[-1,1,1]]},ring(.49,.026,.78,GOLD),...Array.from({length:9},(_,i)=>{const q=i/9*PI*2;return{p:K(.075,.22,[sin(q)*.49,1.03,cos(q)*.49],[cos(q)*.14,0,-sin(q)*.14],GOLD,[1,1,.6])}}),...Array.from({length:9},(_,i)=>{const q=(i+.5)/9*PI*2;return{p:S(.034,[sin(q)*.515,.86,cos(q)*.515],1,i%2?'#d8405a':'#5fc8ff')}})],
 8:(a,b)=>[ring(.478,.05,.64,b,{h:1.5,a:-.06,d:.98}),...two(s=>[{p:strand([[s*.03,.6,-.5],[s*.12,.45,-.62],[s*.1,.2,-.64]],.04,.012,b)}]),{p:S(.06,[0,.61,-.52],1,b)}],
 9:(a,b,m)=>[dome(.535,.52,m,{s:[1,1.02,1.02]}),ring(.535,.045,.53,mixC(m,'#000000',.25),{h:1.4}),{p:CP(.03,.4,[0,.92,.3],[-.85,0,0],mixC(m,'#000000',.25))},...two(s=>[{p:strand([[s*.46,.72,0],[s*.72,.76,.02],[s*.86,1.02,.06],[s*.74,1.26,.12]],.1,.012,'#efe2c8',16)},{p:Y(.115,.115,.06,[s*.49,.725,0],[0,0,PI/2-.1],mixC(m,'#000000',.25))}])],
 10:()=>[{p:[new T.CylinderGeometry(.86,.92,.04,36),'#d8b468',[0,.76,0],[-.05,0,0]]},dome(.5,.77,'#e0c078',{s:[1,.72,1]}),ring(.5,.035,.81,'#a83c30',{h:1.8})],
 11:()=>[ring(.49,.04,.74,'#5a8a4a',{a:-.08}),...Array.from({length:13},(_,i)=>{const q=i/13*PI*2,x=sin(q)*.51,z=cos(q)*.51,y=.755-cos(q)*.04,c=['#f4c0d0','#ffe9b0','#e8a0ff','#ffffff','#ff9a8a'][i%5];return[{p:S(.075,[x,y,z],[1,.8,1],c)},{p:S(.033,[x*1.09,y+.035,z*1.09],1,'#f0b040')}]}).flat(),...Array.from({length:10},(_,i)=>{const q=(i+.4)/10*PI*2;return{p:S(.055,[sin(q)*.5,.7-cos(q)*.04,cos(q)*.5],[1.4,.4,.8],'#6fa85a')}})],
 12:(a,b)=>[dome(.525,.56,b,{s:[1,.96,1.01],a:-.07}),ring(.52,.03,.57,mixC(b,'#000000',.18),{a:-.07}),{p:S(.07,[0,.52,-.55],1,b)},...two(s=>[{p:strand([[s*.03,.5,-.55],[s*.15,.36,-.66],[s*.13,.1,-.66]],.055,.012,b)}])],
 13:()=>[ring(.47,.018,.78,'#7a5642',{a:-.05}),...two(s=>[{p:strand([[s*.22,.88,0],[s*.42,1.14,-.06],[s*.5,1.45,0],[s*.38,1.7,.08]],.05,.014,'#e8d6b4',16)},{p:strand([[s*.4,1.12,-.05],[s*.62,1.24,.06],[s*.72,1.42,.12]],.034,.008,'#e8d6b4',9)},{p:strand([[s*.48,1.38,-.01],[s*.66,1.52,-.04],[s*.7,1.68,-.02]],.03,.008,'#e8d6b4',9)}])],
 14:(a)=>[dome(.52,.7,a,{s:[1,.72,1.06],a:-.1}),{p:[new T.CylinderGeometry(.55,.6,.07,30),mixC(a,'#000000',.2),[0,.72,.03],[-.1,0,0],[1,1,1.22]]},{p:strand([[.42,.78,.05],[.56,1.02,-.16],[.52,1.22,-.46]],.05,.01,'#d8503c',12)},{p:S(.07,[.5,1.02,-.16],[.5,1.6,1.7],'#d8503c')}]};
const LID={1:.62,2:.6,3:.78,4:.66,5:-9,9:.52,10:.74,12:.56,14:.7,98:.66,99:.5};
// ---------- glasses and the like
const lens=(x,r=.118)=>({p:[new T.TorusGeometry(r,.014,8,26),GOLD,[x,.37,.485]]}),arm=s=>({p:CP(.01,.4,[s*.4,.38,.28],[PI/2,-s*.45,0],GOLD)}),strap=(y,c,t=.02,a=0)=>({p:[new T.TorusGeometry(.476,t,8,40),c,[0,y,0],[PI/2,a,0],[1,1,1.6]]});
const EYEW=[()=>[],()=>[lens(-.2),lens(.2),{p:CP(.011,.08,[0,.39,.5],[0,0,PI/2],GOLD)},...two(s=>[arm(s)])],()=>[strap(.47,'#241c24',.016,.2),{p:[new T.SphereGeometry(.125,16,10),'#241c24',[.2,.375,.4],0,[1,1.05,.55]]}],()=>[lens(.2,.125),{p:strand([[.325,.35,.47],[.42,.15,.36],[.4,-.1,.32]],.008,.008,GOLD)}],(a,b)=>[strap(.375,b,.045),...two(s=>[{p:strand([[s*.03,.37,-.48],[s*.12,.22,-.58],[s*.1,0,-.58]],.04,.012,b)}])]];
// ---------- metal
const hoop=(p,r,t,c,ro)=>({p:[new T.TorusGeometry(r,t,8,20),c,p,ro||0]}),stud=(p,r,c)=>({p:S(r,p,1,c)});
const EARS=[()=>[],m=>two(s=>[stud([s*.535,.155,.03],.034,m)]),m=>two(s=>[hoop([s*.53,.07,.01],.085,.016,m,[0,PI/2,0])]),m=>two(s=>[hoop([s*.53,.33,-.01],.055,.018,m,[.3,PI/2-.2,0]),stud([s*.535,.155,.03],.03,m)]),m=>two(s=>[0,1,2,3].map(i=>stud([s*(.545-Math.abs(i-1.5)*.008),.15+i*.075,.04-i*.018],.026,m))),m=>two(s=>[stud([s*.535,.155,.03],.028,m),{p:CP(.01,.16,[s*.545,.04,.03],0,m)},{p:S(.042,[s*.545,-.07,.03],[.8,1.35,.8],'#5fc8ff')}]),m=>[stud([.535,.155,.03],.034,m),hoop([-.53,.07,.01],.085,.016,m,[0,PI/2,0])]];
const NOSE=[()=>[],m=>[stud([.082,.265,.5],.026,m)],m=>[hoop([.08,.235,.5],.042,.012,m,[0,1.0,0])],m=>[hoop([0,.222,.515],.034,.011,m,[.25,0,0]),stud([.03,.2,.525],.016,m),stud([-.03,.2,.525],.016,m)]];
const brows=m=>[stud([.3,.56,front(.3,.56)+.022],.024,m),stud([.32,.43,front(.32,.43)+.012],.024,m)],lipr=m=>[hoop(at(.09,.105,.012),.04,.012,m,[0,.5,0])];
const LIP=[()=>[],brows,lipr,m=>[stud(at(0,.075,.01),.024,m)],m=>two(s=>[stud(at(s*.1,.09,.01),.022,m)]),m=>[...brows(m),...lipr(m)]];
const PM=['#d8dee8','#f0bc50','#3c3c48','#e8a898','#7fe0d0'];
const DS={knight:'#f6c09c',brute:'#f6bd99',thief:'#f3b18a',witch:'#f5ba94',duelist:'#f6c09c',fletcher:'#f4b690',waker:'#d8b490',bellringer:'#f6bd99',gleaner:'#f0ae84',lamplighter:'#f5ba94'},DH={knight:'#e0b888',brute:'#8e847d',thief:'#a05f48',witch:'#2e2c30',duelist:'#e0b888',fletcher:'#9a5943',waker:'#8e8e96',bellringer:'#a0522e',gleaner:'#d8b068',lamplighter:'#4a3a34'},DC={knight:'#c23040',brute:'#4e6d84',thief:'#008a55',witch:'#4b4673',duelist:'#c23040',fletcher:'#008a55',waker:'#73233c'},DT={knight:'#94a0a5',brute:'#65584f',thief:'#09665a',witch:'#a71a5c',duelist:'#94a0a5',fletcher:'#09665a',waker:'#565783'};
// A whole skull that sits just under the skin. The heads we started from are open wherever their own hair or beard used to be,
// so without this a short haircut could show daylight through a cheek
const under={},OY=.42,skull9=k=>{if(under[k])return under[k];const U=44,W=26,rs=[],own=n=>{const h=head(n),o=[];for(let t=0;t<h.idx.length;t+=3){if(h.uvk[h.idx[t]]!='0,0')continue;const a=h.idx.slice(t,t+3).map(i=>V(h.pos[i*3],h.pos[i*3+1],h.pos[i*3+2])),c=[0,1,2].map(d=>(a[0].getComponent(d)+a[1].getComponent(d)+a[2].getComponent(d))/3);if(!ear(c))o.push(a)}return o},A=own(k),B=k=='knight'?own('brute'):own('knight'),O=V(0,OY,0),D=V(0,0,0),p=V(0,0,0),far=(L)=>{let m=0;ray.origin.copy(O);ray.direction.copy(D);for(const t of L)if(ray.intersectTriangle(t[0],t[1],t[2],false,p)){const d=p.distanceTo(O);if(d>m)m=d}return m};
 for(let i=0;i<=W;i++)for(let j=0;j<U;j++){const f=i/W*PI,a=j/U*PI*2;D.set(sin(f)*sin(a),cos(f),sin(f)*cos(a));let r=far(A)||far(B);if(r&&D.z>.7&&Math.abs(D.x)<.45&&D.y<.12)r-=.055;rs.push(r?r-.012:0)}
 const at9=(i,j)=>i*U+(j+U)%U,open=rs.map(r=>!r),av=rs.filter(r=>r).reduce((x,y)=>x+y,0)/rs.filter(r=>r).length;rs.forEach((r,i)=>{if(!r)rs[i]=av});for(let n=0;n<160;n++)for(let i=0;i<=W;i++)for(let j=0;j<U;j++)if(open[at9(i,j)]){const u=Math.max(0,i-1),d=Math.min(W,i+1);rs[at9(i,j)]=(rs[at9(u,j)]+rs[at9(d,j)]+rs[at9(i,j-1)]+rs[at9(i,j+1)])/4}
 const P=[],I=[];for(let i=0;i<=W;i++)for(let j=0;j<U;j++){const f=i/W*PI,a=j/U*PI*2,r=rs[at9(i,j)];P.push(sin(f)*sin(a)*r,OY+cos(f)*r,sin(f)*cos(a)*r);if(i<W){const q=at9(i,j),w=at9(i,j+1);I.push(q,q+U,w,w,q+U,w+U)}}return under[k]=[P,I]};
const shell=(k,tk)=>{const[P,I]=skull9(k),g=new T.BufferGeometry(),q=new Float32Array(P);if(tk){const v=V(0,0,0);for(let i=0;i<q.length;i+=3){v.set(q[i],q[i+1],q[i+2]);tk(v);q[i]=v.x;q[i+1]=v.y;q[i+2]=v.z}}g.setAttribute('position',new T.BufferAttribute(q,3));g.setIndex(I);g.computeVertexNormals();g.setAttribute('uv',new T.BufferAttribute(new Float32Array(q.length/3*2),2));return g};
// Under hair the scalp sits a little deeper, so it never shows through
const tuck=q=>v=>{const t=Math.min(1,Math.max(0,(v.y-.5)/.2)),b=Math.min(1,Math.max(0,(-v.z-.05)/.2))*Math.min(1,Math.max(0,(v.y-.12)/.2)),k=1-q*Math.max(t,b);v.set(v.x*k,.42+(v.y-.42)*k,v.z*k)};
const made=new Map();
export function makeHead(l,cls){const key=cls+Object.values(l).join();let g=made.get(key);if(g)return g;const sk=SKIN[l.sk][1]||DS[cls],hr=HAIR[l.hr][1]||DH[cls],bc=l.bc?HAIR[l.bc][1]||DH[cls]:hr,c1=CLOTH[l.c1][1]||DC[cls],c2=CLOTH[l.c2][1]||DT[cls],mt=METAL[l.mt][1]||'#aeb8c4',pm=PM[l.pm],L=[],skull=l.f==4,add=(a,lid)=>{for(const o of a){if(Array.isArray(o)){if(lid==null||lid>1)L.push(o);continue}if(lid!=null&&(o.top||o.p[2][1]>lid))continue;L.push(o.p)}};
 if(!skull){const k=SRC[l.f],tk=l.h==5||[2,3,10,11].includes(l.w)?tuck(.09):l.w?tuck(.03):null,mid=c=>c[2]>.24&&Math.abs(c[0])<.15&&c[1]<.42;
  L.push([shell(k,tk),sk],[cut(k,z=>z=='0,0',tk),sk],[cut(k,z=>z=='2,0'),'#17131c'],[cut(k,(z,c,b)=>z=='1,0'&&b),mixC(hr,'#000000',.12)]);
  // the rugged face was made with a beard on, so it borrows a chin; the others borrow the back of a skull
  if(k=='brute')L.push([cut('knight',(z,c)=>z=='0,0'&&!ear(c)&&c[1]<.34&&!(c[2]>.42&&Math.abs(c[0])<.13&&c[1]>.17)),sk]);else L.push([cut('brute',(z,c)=>z=='0,0'&&!ear(c)&&!mid(c),tk),sk])}
 const lid=LID[l.h];if(lid!==-9){const parts=HAIRS[l.w](hr);if(skull)for(const o of parts)if(Array.isArray(o))o[0].translate(0,-.42,0).scale(1.055,1.055,1.055).translate(0,.42,0);if(lid==null)add(parts);else{// under a hat only what hangs below it is left
   for(const o of parts){if(!Array.isArray(o)){if(!o.top&&o.p[2]&&o.p[2][1]<lid||!o.top&&!o.p[2])L.push(o.p);continue}const q=o[0],ix=q.index.array,P=q.attributes.position,I=[];for(let t=0;t<ix.length;t+=3)if((P.getY(ix[t])+P.getY(ix[t+1])+P.getY(ix[t+2]))/3<lid)I.push(ix[t],ix[t+1],ix[t+2]);if(I.length){const n=q.clone();n.setIndex(I);L.push([n,o[1]])}}}}
 if(!skull||l.d>1)add(BEARDS[l.d](bc,sk));if(HATP[l.h])add(HATP[l.h](c1,c2,mt));if(!skull||l.e!=1)add(EYEW[l.e](c1,c2));if(!skull){if(l.h!=5)add(EARS[l.pe](pm));add(NOSE[l.pn](pm));add(LIP[l.pb](pm))}
 if(!L.length)return null;g=fuse(L.map(o=>[o[0].index?.array instanceof Uint32Array||!o[0].index?o[0]:o[0],...o.slice(1)]));if(made.size>40)made.clear();made.set(key,g);return g}
