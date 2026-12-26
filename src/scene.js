// The places you walk through when nothing is trying to kill you: an inn, and rooms you half remember
import {bare,finish,flood,N} from './world.js';import {SC} from './story.js';
const ROOM={inn:[-7.2,7.2,-5,4.6],corridor:[-9.6,9.6,-2.9,2.5],nursery:[-4.6,4.6,-4.7,6.2],guardroom:[-5,5,-5,6.6]};
export function makeScene(k){const sc=SC[k]||SC.inn,p=sc.place,g=new Uint8Array(N*N),m=bare('home',g,4242),c=N/2;m.scene=SC[k]?k:'inn';m.place=p;m.dusk=sc.dusk||0;m.room=ROOM[p];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=(x+.5-c)*3,Z=(y+.5-c)*3;if(Math.abs(X)<18&&Math.abs(Z)<15)g[y*N+x]=1}
 // furniture you cannot walk through. The walls themselves are held by the fight engine: see room in sim.js
 const put=(x,z,r,id='wl')=>m.solids.push({x,z,r,s:0,id,own:1}),row=(x0,x1,z,r)=>{for(let x=x0;x<=x1+.01;x+=r)put(x,z,r)};
 const S=m.spots;S.hearth={x:0,z:9999,r:3};
 if(p=='inn'){row(2.6,6.2,-2.35,.45);put(6.6,-3.2,.5);row(-1.2,1.2,-4.5,.6);for(const z of[-3.9,-.9])for(let k=0;k<3;k++)put(-6.4+k*.75,z,.6);put(-2.1,1.1,.75);put(-1.5,1.1,.7);S.door={x:6.2,z:2.9,r:1.5}}
 if(p=='corridor'){S.pegs={x:-3,z:-1.6,r:2}}
 if(p=='nursery'){put(-.5,-3.5,.9);put(.5,-3.5,.9);put(-.5,-2.6,.75);put(.5,-2.6,.75);S.chair={x:1.95,z:-2.3,r:1.7}}
 if(p=='guardroom'){put(-.7,-2.5,.7);put(.7,-2.5,.7);put(4,3,.8);put(-4,4.2,.6);S.list={x:-4,z:-1,r:2}}
 m.start=sc.start;m.D=flood(g,c,c);return finish(m)}
