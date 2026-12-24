// Playing together, live. Each phone moves its own hero; the host's phone moves the foes. Everything passes through
// one small room in Firebase's Realtime Database, so it works between homes. Loaded only when someone hosts or joins.
import {initializeApp,_registerComponent,deleteApp} from 'firebase/app';
import {Component} from '@firebase/component';
import {getDatabase,ref,set,get,push,remove,onValue,onChildAdded,onChildChanged,onChildRemoved,onDisconnect,connectDatabaseEmulator,goOffline,query,limitToLast} from 'firebase/database';
import {A,token,code} from './account.js';
const FB=window.SQ_FIREBASE;let db,app,un=[],room=null,uid='';
function open(){if(db)return;uid=A.acct.uid;_registerComponent(new Component('auth-internal',()=>({getUid:()=>uid,getToken:async()=>({accessToken:await token()}),addAuthTokenListener:f=>{token().then(t=>f(t),()=>f(null))},removeAuthTokenListener(){}}),'PRIVATE'));
 const url=FB.live||`https://${FB.projectId}-default-rtdb.firebaseio.com`;app=initializeApp({apiKey:FB.apiKey,projectId:FB.projectId,databaseURL:url},'raw'+Date.now());db=getDatabase(app);if(FB.liveLocal){const[h,p]=FB.liveLocal.split(':');connectDatabaseEmulator(db,h,+p)}}
const slow=(p,ms=12000)=>Promise.race([p,new Promise((_,b)=>setTimeout(()=>b({msg:'No answer. Check your connection and try again.'}),ms))]),R=p=>ref(db,'rooms/'+room.c+(p?'/'+p:''));
const bad=e=>({msg:e?.msg||(/permission/i.test(e?.message||e?.code||'')?'Parties are not switched on yet. Try again later.':'Could not reach the party. Try again.')});
export async function host(state,old){open();for(let i=0;i<5;i++){const c=old&&!i?old:code(5);room={c,host:true};try{const was=await slow(get(R('h')));if(was.exists()&&!(old&&!i&&was.val().u==uid))continue;if(old&&!i&&!was.exists())continue;await slow(set(R('h'),{u:uid,at:Date.now(),s:state}));return c}catch(e){room=null;throw bad(e)}}throw{msg:'Could not open a party. Try again.'}}
export async function find(c){open();room={c,host:false};let s;try{s=await slow(get(R('h')))}catch(e){room=null;throw bad(e)}if(!s.exists()||s.val().s=='end'||Date.now()-s.val().at>432e5){room=null;throw{msg:'No party with that code. Check the letters, or ask for a new code.'}}return{u:s.val().u,s:s.val().s}}
export async function count(){const s=await slow(get(R('p')));return s.exists()?Object.keys(s.val()).length:0}
// on: world(state), who(uid,packet), left(uid), foes(packet), roster(list), msg(uid,message), gone(reason)
export function listen(on){const r=room;let seen=false,again=false,lost=0,t0=Date.now()-1500;const P=(s,f)=>{try{f(JSON.parse(s))}catch(e){}};
 un.push(onValue(R('h'),s=>{if(s.exists()&&s.val().s=='end'&&!r.host)return on.gone('The host ended the party. Everything you earned is yours to keep.');if(!s.exists()){if(!r.host&&seen&&!lost)lost=setTimeout(()=>room===r&&on.gone('The party has ended. Everything you earned is yours to keep.'),25000);return}seen=true;clearTimeout(lost);lost=0;if(!r.host)P(s.val().s,on.world)},()=>on.gone('The connection to the party was lost.')));
 const who=s=>{if(s.key!=uid)P(s.val(),d=>on.who(s.key,d))};un.push(onChildAdded(R('p'),who),onChildChanged(R('p'),who),onChildRemoved(R('p'),s=>s.key!=uid&&on.left(s.key)));
 if(!r.host)un.push(onValue(R('f'),s=>s.exists()&&P(s.val(),on.foes)),onValue(R('r'),s=>s.exists()&&P(s.val(),on.roster)));
 un.push(onChildAdded(query(R('m'),limitToLast(40)),s=>{const v=s.val();if(v&&v.u!=uid&&v.t>t0)P(v.d,d=>on.msg(v.u,d))}));
 // a phone that was away picks up where it left off
 un.push(onValue(ref(db,'.info/connected'),s=>{if(s.val()!==true)return;onDisconnect(ref(db,'rooms/'+r.c+'/p/'+uid)).remove().catch(()=>{});if(again)on.back();again=true}))}
const quiet=p=>p.catch(()=>{});
export const world=s=>room?.host&&quiet(set(R('h'),{u:uid,at:Date.now(),s})),me=d=>room&&quiet(set(R('p/'+uid),JSON.stringify(d))),foes=d=>room&&quiet(set(R('f'),JSON.stringify(d))),roster=d=>room&&quiet(set(R('r'),JSON.stringify(d)));
export function msg(d){if(!room)return;const k=push(R('m'));quiet(set(k,{u:uid,t:Date.now(),d:JSON.stringify(d)}));setTimeout(()=>room&&quiet(remove(k)),6000)}
export async function close(){const r=room;un.forEach(f=>f());un=[];if(r&&db){try{const n='rooms/'+r.c;if(r.host){await slow(set(ref(db,n+'/h'),{u:uid,at:Date.now(),s:'end'}),3000);await new Promise(f=>setTimeout(f,500))}else await new Promise(f=>setTimeout(f,250));await slow(r.host?remove(ref(db,n)):remove(ref(db,n+'/p/'+uid)),4000)}catch(e){}}room=null;const d=db,a=app;db=app=null;try{if(d)goOffline(d);if(a)await deleteApp(a)}catch(e){}}
