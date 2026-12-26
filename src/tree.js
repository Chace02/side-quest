// Three new kinds of traveler, a new kind of weapon, and what everybody can grow into.
// Level 7 opens one of three paths, level 14 one of two branches, and at 21 a branch becomes what it was always going to be.
import {CLS,SK,LEARN,LANDS} from './data.js';import {KIND,OWN} from './data2.js';import {SUB,PATH_AT} from './data3.js';import {ENDER,RINGW,TOWERW} from './gear.js';
export const BR_AT=14,FIN_AT=21,SLOTS=4;
// ---------- the scythe
KIND.scythe={n:'Scythe',w:'Wide, slow sweeps that drag foes together',ty:['Scythe','War Scythe','Hay Sickle']};
ENDER.scythe=['Gather in','The third sweep of a combo drags everything near you into one place'];
// ---------- three more people who woke up
Object.assign(CLS,{
 bellringer:{n:'Bellringer',d:'Somebody has to say when the day is over. It may as well be loud.',how:'Tough, and good for friends',mo:'brute',main:'hrt',st:{vig:15,mig:13,gra:8,wit:9,hrt:16},sk:['toll','evensong'],grow:['hrt','vig','mig'],die:[1,8],types:['Warhammer','Bell Hammer','Mallet']},
 gleaner:{n:'Gleaner',d:'You take what the harvest leaves behind. The harvest has left rather a lot.',how:'Pulls crowds in, cuts them down',mo:'thief',main:'mig',st:{vig:13,mig:15,gra:12,wit:11,hrt:9},sk:['gather','windrow'],grow:['mig','vig','gra'],die:[1,9],types:['Scythe','War Scythe','Hay Sickle']},
 lamplighter:{n:'Lamplighter',d:'It was only ever a job. You lit them at dusk and put them out at dawn. You are owed a hundred years\' wages.',how:'Lanterns that hold the ground',mo:'witch',main:'wit',st:{vig:12,mig:10,gra:13,wit:16,hrt:10},sk:['plant','longwick'],grow:['wit','gra','vig'],die:[1,8],types:['Spear','Pike','Boar Spear']}});
Object.assign(OWN,{bellringer:'hammer',gleaner:'scythe',lamplighter:'spear'});
Object.assign(SK,{
 // bellringer
 toll:{n:'Toll',c:2,tg:'foes',dc:[1,8],m:'hrt',p:15,pr:4,d:'Shakes every foe near you. You and your friends hit 15% harder for 4 seconds',a:'heavy'},
 evensong:{n:'Evensong',s:'Heal and ward everyone',c:2,tg:'party',heal:[1,6,'hrt'],ward:[4,'hrt'],d:'A little healing and a ward for everyone near',a:'cheer'},
 peal:{n:'Peal',c:2,tg:'foes',dc:[2,6],m:'hrt',p:8,rng:1,d:'A ring of sound that hits far off foes as well',a:'heavy'},
 clapper:{n:'Clapper',c:2,tg:'foe',w:1.1,p:22,d:'One blow, straight to the balance',a:'heavy'},
 hourbell:{n:'Hour Bell',c:2,tg:'foes',dc:[1,6],m:'hrt',p:10,chill:1,d:'Everyone hears how late it is. Foes slow down',a:'raise'},
 restbell:{n:'Bedtime',s:'Heal everyone. Slow to come back',c:2,tg:'party',heal:[3,6,'hrt'],once:1,cleanse:1,d:'Heals everyone well and clears what ails them. Slow to come back',a:'raise'},
 carillon:{n:'Carillon',c:4,tg:'foes',dc:[4,6],m:'hrt',p:22,pr:7,d:'Every bell you ever rang, at once. Everybody on your side hits harder for a while',a:'heavy'},
 // gleaner
 gather:{n:'Gather',c:1,tg:'foes',dc:[1,5],m:'mig',p:4,pull:5.5,wide:2.4,d:'Hook every foe near you and drag them in',a:'spin'},
 windrow:{n:'Windrow',c:2,tg:'foes',w:.72,p:5,per:.16,d:'One long sweep. 16% more damage for every foe it catches',a:'spin'},
 chaff:{n:'Chaff',c:2,tg:'foes',dc:[1,6],m:'mig',p:8,chill:1,d:'Dust in everybody\'s eyes. They slow down and hit softer',a:'throw'},
 stubble:{n:'Stubble Cut',c:2,tg:'foes',w:.55,p:4,bleed:3,d:'A low sweep at the ankles that leaves everybody bleeding',a:'spin'},
 flail:{n:'Threshing',c:3,tg:'foe',w:.7,hits:3,p:6,d:'Three quick blows to one foe, for when there is only one',a:'heavy'},
 gleanings:{n:'Gleanings',c:2,tg:'foes',dc:[1,6],m:'mig',p:3,leech:.45,d:'Hits every foe and gives you part of it back',a:'spin'},
 lastsheaf:{n:'The Last Sheaf',c:4,tg:'foes',w:1.35,p:14,pull:6.5,per:.12,wide:2,d:'Pull everyone in, and bring it down once',a:'spin'},
 // lamplighter
 plant:{n:'Plant a Lantern',s:'Burns foes who stand in its light',c:1,tg:'self',lan:1,d:'Its light burns any foe standing in it for 12 seconds. You can keep three lit',a:'throw'},
 longwick:{n:'Long Wick',c:2,tg:'foe',w:1.1,p:7,burn:2,line:1,d:'A long burning thrust that goes through everyone in a line',a:'stab'},
 snuff:{n:'Snuff',c:2,tg:'foe',w:.95,p:9,lit:.45,d:'45% more damage to a foe standing in your light',a:'stab'},
 moreoil:{n:'More Oil',s:'Lanterns burn anew',c:1,tg:'self',oil:1,ward:[4,'wit'],d:'Every lantern burns as if you had just lit it, and you gain a ward',a:'raise'},
 flare:{n:'Flare',c:2,tg:'foes',dc:[1,6],m:'wit',p:17,rng:1,d:'A flash that staggers everyone who was looking',a:'cast'},
 guiding:{n:'Guiding Light',s:'Heal everyone. More by a lantern',c:2,tg:'party',heal:[2,5,'hrt'],perlan:.35,d:'Heals everyone near, and 35% more for each lantern you have lit',a:'raise'},
 bonfire:{n:'Bonfire',c:4,tg:'foes',dc:[3,7],m:'wit',p:14,burn:4,rng:1,blow:.5,d:'A great blaze. Every lantern you have lit goes up with it for half as much again',a:'cast'},
 // what the third paths and the new classes bring
 standard:{n:'Raise the Standard',s:'Everyone hits harder',c:3,tg:'party',pr:9,ward:[5,'hrt'],d:'You and your friends hit 15% harder for 9 seconds, and gain a ward',a:'cheer'},
 briarwall:{n:'Bramble',c:3,tg:'foes',dc:[1,8],m:'mig',p:16,chill:1,bleed:2,ward:[5,'vig'],d:'Thorns hold every foe near you, and close around you as a ward',a:'heavy'},
 allin:{n:'All In',c:3,tg:'foe',w:.9,hits:3,p:4,luck:1,d:'Three cuts. Each is worth anything from nothing much to double',a:'dual'},
 snowglobe:{n:'Snow Globe',c:3,tg:'foes',dc:[2,7],m:'wit',p:20,chill:1,rng:1,d:'A small winter, shaken. Everyone inside slows down and stumbles',a:'cast'},
 stillness:{n:'Perfect Stillness',c:2,tg:'self',rip:1,edge:2,ward:[6,'gra'],s:'2 Edge, a ward, and hard counters',d:'Stand quite still. Gain 2 Edge and a ward, and your counters hit hard',a:'cheer'},
 hail:{n:'Hail',c:3,tg:'foes',w:.42,hits:3,p:3,rng:1,d:'Three quick bolts for every foe',a:0},
 sleepwalk:{n:'Sleepwalk',c:3,tg:'self',hide:1,heal:[2,6,'wit'],s:'Hide, heal, and strike true',d:'You are not quite here. Foes lose you, you heal, and your next hit is critical',a:'dodge'},
 vesperbell:{n:'Vesper Bell',s:'A great healing',c:3,tg:'party',heal:[3,6,'hrt'],ward:[4,'hrt'],d:'The bell that means you may stop now. Heals and wards everyone near',a:'raise'},
 alarum:{n:'Alarum',c:3,tg:'foes',dc:[2,8],m:'hrt',p:16,pr:7,d:'Hits every foe, and everybody on your side hits harder for 7 seconds',a:'heavy'},
 deathknell:{n:'Death Knell',c:3,tg:'foe',dc:[3,8],m:'hrt',p:16,mark:3,d:'A single low note for a single foe. They take a third more damage for a while',a:'heavy'},
 redsheaf:{n:'Red Sheaf',c:3,tg:'foes',w:.85,p:6,leech:.35,bleed:2,d:'Cuts every foe, leaves them bleeding, and heals you',a:'spin'},
 blightfall:{n:'Blightfall',c:3,tg:'foes',dc:[2,6],m:'mig',p:6,mark:2,chill:1,rng:1,d:'Curse every foe you can see. They take a third more damage and hit softer',a:'raise'},
 millwheel:{n:'Mill Wheel',c:3,tg:'foes',w:.4,hits:4,p:4,pull:3,d:'Round and round and round, dragging everybody along',a:'spin'},
 brazier:{n:'Brazier',s:'Two lanterns that burn hot',c:3,tg:'self',lan:2,hotlan:1.4,d:'Plant two lanterns at once, and they burn 40% hotter',a:'throw'},
 longdusk:{n:'Long Dusk',s:'Two lanterns that slow',c:3,tg:'self',lan:2,coldlan:1,d:'Plant two lanterns at once. Whoever stands in their light can hardly lift their feet',a:'throw'},
 glare:{n:'Glare',c:3,tg:'foes',dc:[2,6],m:'wit',p:24,rng:1,d:'Too bright to look at. It takes the balance out of everyone',a:'cast'}});
Object.assign(LEARN,{bellringer:[['peal','clapper'],['hourbell','restbell'],['carillon','secondwind']],gleaner:[['chaff','stubble'],['flail','gleanings'],['lastsheaf','secondwind']],lamplighter:[['snuff','moreoil'],['flare','guiding'],['bonfire','secondwind']]});
// ---------- the third path of everybody else, and three each for the new ones
const path=(k,cls,n,sk,c,d,l,f)=>SUB[k]={cls,n,sk,c,d,l,f};
path('bannerman','knight','Standard-bearer','standard','#ffb0a0','Everything you do for friends is 30% stronger, and you hit 6% harder','Somebody has to stand where everyone can see them. It is not a comfortable place.',{ward:1.3,heal:1.15,dm:1.06});
path('greenward','brute','Greenwarden','briarwall','#9fd070','You take 8% less from everything, and heal 0.4% of your health every second','You planted one, once, to make up for it. Then another. Then you lost count.',{tk:.92,regen:.004});
path('cardsharp','thief','Cardsharp','allin','#ffd76a','8% more critical hits, and they do 15% more','You have never cheated. You have only ever remembered very well.',{crit:.08,critd:1.15});
path('winterw','witch','Winter Witch','snowglobe','#a8e4ff','Chilled foes take 20% more from you','Nobody else remembered how to make snow. You kept a little back, in a jar.',{cold:1.2});
path('stillblade','duelist','Stillblade','stillness','#c8f0e0','Parries heal you for 4% of your health and are 25% stronger','You learned to fight by learning, very slowly, to stop moving.',{par:.04,parp:1.25});
path('stormstring','fletcher','Stormstring','hail','#b8c8ff','You shoot 8% harder and strikes give back 15% more Focus','It is not a matter of aiming. It is a matter of there being nowhere without an arrow in it.',{dm:1.08,foc:1.15});
path('dreamwalk','waker','Dreamwalker','sleepwalk','#d8c0ff','You take 7% less from everything, and your skills hit 12% harder','You only woke up the once. You have been careful not to do it any harder.',{tk:.93,skd:1.12});
path('vesper','bellringer','Vesper Bell','vesperbell','#ffe6b0','All your healing is 30% stronger, and your wards 20% bigger','Every evening for thirty years, at the same minute. People set their hearts by it.',{heal:1.3,ward:1.2});
path('warbell','bellringer','War Bell','alarum','#ff9a7a','You hit 8% harder and shake balance 25% more','They used to ring you when the river rose. It has risen.',{dm:1.08,poa:1.25});
path('knell','bellringer','Funeral Bell','deathknell','#b8b0d8','18% more damage to foes below half their health','One stroke for each year. You are tired of counting so high.',{exe:1.18});
path('redreap','gleaner','Red Gleaner','redsheaf','#ff7a70','You heal for 4% of the damage you deal','Waste not. That is all your grandmother ever said, about anything.',{leech:.04});
path('blighter','gleaner','Blight Gleaner','blightfall','#b0d060','Foes who are chilled, bleeding or marked take 12% more from you','You know which plants to leave. You have started bringing them along.',{sick:1.12});
path('miller','gleaner','Windmiller','millwheel','#bfe4f0','You hit 5% harder for each foe close to you, up to four, and take 7% less from everything','The wind stopped too, that evening. You decided to be it.',{many:.05,tk:.93});
path('firekeep','lamplighter','Firekeeper','brazier','#ffa050','Your lanterns burn 25% hotter','You were always told not to stand too close. You were never told why.',{lan:1.25});
path('gloaming','lamplighter','Gloamkeeper','longdusk','#a0b0ff','Chilled foes take 12% more from you, and you take 5% less from everything','Not day, not night. You had the whole street to yourself, and you loved it.',{cold:1.12,tk:.95});
path('glarer','lamplighter','Glarebearer','glare','#fff4b0','Skills shake balance 20% more, you hit staggered foes 12% harder, and you take 7% less from everything','You turned the wick right up, once, to see what would happen. So did everybody.',{skp:1.2,stg:1.12,tk:.93});
// ---------- level 14. m: how it changes the skill your path gave you. f: what else it gives
export const BR={},ULT={};
// b(branch, path, name, color, passive, what the skill does now, a line, f, m, final class, ultimate, what it does, kind, numbers, a line for the moment it happens)
const b=(k,p,n,c,d,sd,l,f,m,fn,u,ud,t,o,fl)=>{BR[k]={p,n,c,d,sd,l,f};const s=SUB[p].sk;SK[s+'_'+k]={...SK[s],...m,base:s,d:SK[s].d+'. '+sd};ULT[k]={fn,u,d:ud,t,c,...o,l:fl}};
b('candlemas','paladin','Candlebearer','#ffe9a8','Healing is 15% stronger, and healing you give yourself reaches friends nearby','Dawnstrike heals half as much again, and heals friends near you too','You were told to keep one light on. You have kept one on.',{heal:1.15,share:.5},{heal:[3,6,'hrt'],hp:1},'The Morning Kept','First Light','A slow gold sunrise around you: it heals everyone inside and burns every foe',
 'zone',{s:9,r:6.5,el:'burn',heal:.035,v:'sun'},'The oath said: until the dawn. You have decided not to wait for it.');
b('justicar','paladin','Verdict','#ffc060','Burning foes take 15% more from you, and you hit lords 6% harder','Dawnstrike hits 25% harder and burns twice as long','There is a right way to say sorry with a sword. It takes both hands.',{hot:1.15,big:1.06},{w:1.88,burn:4},'The Last Word of the Law','Sentence','One sword of light comes down on one foe. The worse hurt it is, the harder it lands',
 'execute',{k:1,el:'burn',v:'sword'},'You were sworn in to protect the evening. You find you were always on the side of the morning.');
b('hearthwall','bulwark','Hearthwall','#ffb890','Wards are 25% bigger, and you take 4% less from everything','Bastion is a third bigger and gives everyone 1 Focus','Doors are for keeping things out. Walls are for keeping people in, and warm.',{ward:1.25,tk:.96},{ward:[17,'vig'],stam:1},'The House That Stood','Everybody Inside','Walls of light close round your whole party. For a while nothing gets through, and then it all goes back',
 'guard',{s:6,ward:.5,k:1.2,v:'dome'},'They asked who would hold the door. Nobody asked how long.');
b('thornwall','bulwark','Hedgehog','#c0d8a0','What you block goes back 60% harder, and blocking costs 10% less','Bastion also makes your counters hit hard for a while','Come closer, by all means.',{refl:.24,blk:.9},{rip:1,ward:[14,'vig']},'Nobody\'s Gate','Slam','You take it all in for a few seconds, and then the gate swings shut on everyone',
 'guard',{s:4.5,ward:.32,k:2.2,v:'spikes'},'You have been knocked on for a hundred years. This once, you knock back.');
b('marshal','bannerman','Marshal','#ffd0b0','Calls that make friends hit harder last 40% longer, and you hit 4% harder','The Standard lasts 13 seconds and gives everyone 1 Focus','"With me" is the whole of it. The rest is only shouting.',{long:1.4,dm:1.04},{pr:13,stam:1},'The Ninth Watch, Relieved','All Nine Hundred','The whole Watch falls in behind you, tired and shining, and marches straight ahead',
 'line',{k:1.2,w:3.6,v:'march'},'Nine hundred names. You know them all. You say them, and somebody answers.');
b('sworn','bannerman','Last One Standing','#ff8a80','Up to 25% more damage the more hurt you are, and you take 4% less','The Standard gives a bigger ward and a third more damage to you alone','The flag is in a poor way. So are you. Neither of you has touched the ground.',{low:.25,tk:.96},{ward:[8,'hrt'],rage:3},'The Flag Itself','Not Yet','For a while you simply do not fall, and you hit far harder for it',
 'form',{s:10,dm:1.45,nofall:1,v:'flag'},'When there was nobody left to carry it, it carried you.');
b('redhand','berserk','Red Hand','#ff4a3a','You heal for 4% of the damage you deal','Red Howl heals you for a third of what it does','It is mostly yours. You have stopped checking.',{leech:.04},{leech:.33},'What the Woods Were Afraid Of','Feast','You stop being tired. Every blow is faster, harder, and feeds you',
 'form',{s:11,dm:1.3,haste:1.25,leech:.06,v:'rage'},'You always thought that it was in the trees. It was holding the axe.');
b('splinter','berserk','Splinterheart','#ffa040','9% more critical hits, and up to 15% more damage the more hurt you are','Red Howl hits half as hard again','Something in you went the first winter, and let the light through.',{crit:.09,low:.15},{dc:[3,8],p:14},'The Lightning Tree','Struck','Lightning walks from foe to foe, and back, and back again',
 'chain',{k:1,n:12,v:'bolt'},'A tree that has been struck does not fear weather any more.');
b('landslide','breaker','Landslide','#d8a070','Heavy blows hit 12% harder, and you hit staggered foes 10% harder','Earthbreaker hits a third harder and reaches further','It starts with one stone that has had enough.',{hv:1.12,stg:1.1},{dc:[4,6],wide:1.8},'The Hill That Got Up','Everything Downhill','The ground stands up in a long wave and rolls over whatever is in front of you',
 'line',{k:1,w:3.2,p:60,v:'quake'},'You asked the ground a question. It has been thinking about the answer.');
b('hollowdrum','breaker','Deep Drum','#c0a0ff','You shake balance 25% more, and take 5% less from everything','Earthbreaker costs 1 less Focus','There is a great deal of nothing down there. You can hear it if you knock.',{poa:1.25,tk:.95},{c:2},'The Heartbeat Under the Hill','Boom','Three beats, each one bigger. The last knocks everything off its feet',
 'pulse',{k:1,n:3,r:7,p:34,v:'drum'},'Put your ear to the ground. That is not the ground.');
b('oldgrowth','greenward','Old Growth','#7ac07a','8% more health, and you heal another 0.4% every second','Bramble\'s ward is half as big again','They do not hurry. They have never once been late.',{hp:1.08,regen:.004},{ward:[9,'vig']},'The Oak, Again','Four Hundred Years','A great tree stands up where you are. Its shade heals friends, and its roots hold foes',
 'zone',{s:11,r:6.5,el:'chill',heal:.03,v:'tree'},'You planted an acorn, so that somebody else could sit under it. Sit down.');
b('wildfire','greenward','Slash and Burn','#ff9a50','Burning foes take 20% more from you, and strikes that chill or bleed also burn','Bramble catches fire','Sometimes it is the only way to get anything to grow.',{hot:1.2,kindle:1},{burn:4},'The Field in Autumn','Stubble Fire','Fire runs out from you in rings, and leaves the ground burning',
 'pulse',{k:1,n:3,r:8,el:'burn',v:'fire'},'It looks like the end. Farmers know better.');
b('nobodyt','shade','Nobody in Particular','#8a78d8','Critical hits do 20% more, and you run 5% faster','Nightfall is three cuts','People describe you, afterwards, very carefully, and always differently.',{critd:1.2,spd:1.05},{hits:3},'The Space Between Two Lamps','Lights Out','You are everywhere it is dark. You cut every foe near you, one after another, before any of them turn round',
 'dash',{k:1,n:9,v:'shade'},'You have stolen many things. This time you took the light, and it let you.');
b('lullaby','shade','Quiet One','#a8c0ff','Foes notice you from further off less, and strikes from hiding hit 30% harder','Nightfall costs 1 less Focus','You learned to walk past sleeping people. Then there were none, so you practised on the others.',{shy:.7,amb:1.3},{c:2},'The Hush','Not a Sound','Every foe near you forgets what it was doing. While they stand there, you hit far harder',
 'still',{s:5,r:9,k:.5,v:'hush'},'It was never about not being heard. It was about giving everyone a moment\'s peace.');
b('leech2','venomer','Physician','#90e0b0','You heal for 3% of the damage you deal, and flasks heal 15% more','Blight heals you for part of what it does','First, do no harm. Second, use your judgment.',{leech:.03,sip:1.15},{leech:.35},'The House Call','What You Need','Bottles rain down: medicine on your side, and something else on theirs',
 'rain',{k:1,n:12,el:'bleed',heal:.03,v:'bottle'},'You have been so many people\'s last visitor. You would like to be somebody\'s first.');
b('plague','venomer','Slow Teeth','#b0e050','Bleeds and burns bite 25% deeper, and spread when a foe dies','Blight lasts twice as long','You are not in a hurry. It is very bad news for everybody.',{dotp:1.25,spread:1},{bleed:8},'The Long Illness','It Goes Round','Everything near you is poisoned at once, and it spreads, and it does not stop for a while',
 'plague',{k:1.05,s:9,r:9,v:'cloud'},'Patience is the only poison that nobody has found a cure for.');
b('highroll','cardsharp','High Roller','#ffe070','8% more critical hits, and 20% more glimmers','All In can roll up to three times the damage','The trick is to want it a bit less than they do.',{crit:.08,gl:1.2},{luck:2},'The House Always','Double or Nothing','Turn over cards until you lose. Each one hits harder than the last',
 'gamble',{k:1.25,n:7,v:'cards'},'You turn over the last card. You already knew. You always know. You turn it over anyway.');
b('sleight','cardsharp','Sleight','#d0a0ff','Rolls cost 20% less, and a clean dodge strikes back for 45% of a strike','All In also hides you','It is behind your ear. It has been behind your ear the entire time.',{roll:.8,clean:.45},{hide:1},'The Hand You Were Not Watching','Pick a Card','There are five of you. All of them are holding the same knife',
 'mirror',{s:10,n:4,k:.82,v:'copies'},'Everybody was so busy watching you that nobody noticed you leave.');
b('kettleb','cinder','Boiling Point','#ff7040','Skills hit 12% harder, and burning foes take 8% more','Pyre hits a third harder','It has been on the stove since before the sun stopped. It is ready.',{skd:1.12,hot:1.08},{dc:[3,8]},'The Kettle at the End of the World','Small Sun','You hold it up, just for a second. Then you let it go, and it falls',
 'nova',{k:1,r:7.5,el:'burn',at:'foe',v:'sunfall'},'You only meant to light the kettle. It turns out the sun started the same way.');
b('ashmother','cinder','Ash Mother','#ffc0a0','You heal 0.5% of your health every second near anything burning, and wards are 20% bigger','Pyre leaves you a ward','What is left afterward is very soft, and good for roses.',{warm:.005,ward:1.2},{ward:[7,'wit']},'The One Who Banked the Fire','Embers','Forty sparks go up, look around, and choose somebody',
 'volley',{k:1,n:16,el:'burn',hm:1,v:'sparks'},'Every fire you ever lit has kept a coal for you.');
b('lunar','mothwife','Moon\'s Own','#c8e8ff','You and friends near you heal 0.4% more every second','Moth Cloud heals half as much again','They have never seen it. They have only been told. They would know it anywhere.',{regen:.004,share:.4},{heal:[3,6,'hrt']},'The Lamp in the Window','Come In, Come In','A soft white light. Friends inside cannot be hurt much, and mend fast',
 'zone',{s:9,r:6.5,heal:.05,safe:.6,el:'',v:'moon'},'You left a light on for them, and every one of them came home.');
b('dustwing','mothwife','Dustwing','#e0c0ff','Chilled foes take 15% more from you, and skills hit 8% harder','Moth Cloud also chills every foe near you','There is a powder on the wings. It is best not to breathe in.',{cold:1.15,skd:1.08},{chaff:1},'A Thousand Small Wings','The Whole Attic','Every moth in the country arrives at once, and goes straight for the eyes',
 'rain',{k:1,n:18,el:'chill',v:'moths'},'They were waiting for something to be brave about.');
b('deepwinter','winterw','Deep Winter','#80c8ff','Chilled foes take 12% more, and chills last twice as long','Snow Globe hits half as hard again','It has been a hundred years. It has been saving up.',{cold:1.12,chl:2},{dc:[3,7]},'The First Snow','Snow Day','It snows. Everything stops, the way it used to, and you are the only one out in it',
 'still',{s:5.5,r:10,k:.6,el:'chill',v:'snow'},'Nobody alive has seen it. They all remember it.');
b('icicle','winterw','Icicle','#d0f4ff','9% more critical hits against chilled foes, which do 15% more','Snow Globe costs 1 less Focus','Very small, very clear, and entirely pointed.',{ccrit:.09,critd:1.15},{c:2},'The Window in January','Needle','One long spear of ice, straight through everything between you and the horizon',
 'line',{k:1.05,w:1.6,el:'chill',v:'ice'},'You breathed on the glass, and drew something, and it came true.');
b('oneline','master','One Line','#ffe0c0','You keep 1 more Edge when you spend it, and hit 5% harder','Seven Cuts adds 3 Edge','The first ten thousand were to find out where to put the last.',{keep2:1,dm:1.05},{edge:3},'The Perfect Cut','There','One cut. That is all. Your Edge makes it longer, and nothing makes it miss',
 'execute',{k:1.05,edge:.05,v:'cut'},'So that is what it looks like. It is smaller than you thought. It is exactly right.');
b('tenthous','master','Ten Thousand','#ffa890','Critical hits come 6% more often, and strikes give back 12% more Focus','Seven Cuts is nine cuts','You counted. Of course you counted.',{crit:.06,foc:1.12},{hits:9,w:.32},'The Practice Yard at Night','Again','Every cut you ever practised, all round you, all at once',
 'pulse',{k:1,n:8,r:4.8,v:'blades'},'Again, she used to say. Again. You would give a great deal to hear it again.');
b('partner','dancer','Partner','#ff9ad0','Clean dodges strike back 30% harder and heal you for 2% of your health','Dusk Waltz heals you for part of what it does','It takes two. It does not say that both of them have to want to.',{clean:.3,cheal:.02},{leech:.35},'The Last Dance','May I','You take every foe\'s hand in turn, and turn them once, and let them go',
 'dash',{k:1,n:8,heal:.03,v:'petals'},'The band packed up a hundred years ago. You can still hear it.');
b('footwork','dancer','Light on the Floor','#ffd0f0','You run 6% faster and your stamina is 10% bigger','Dusk Waltz costs 1 less Focus','You have not left a footprint since spring.',{spd:1.06,st:1.1},{c:1},'The Floor Itself','Reel','For a while you never stop moving, and nothing can quite land on you',
 'form',{s:10,dm:1.22,haste:1.3,dodge:.45,v:'ribbons'},'Somebody has to keep the evening moving. It turns out the evening was following you.');
b('glass','stillblade','Glass Lake','#a0f0e8','A parry leaves you a ward worth 6% of your health','Perfect Stillness gives 3 Edge and a bigger ward','If you look down you can see yourself, looking up, and neither of you blinks.',{parw:.06},{edge:3,ward:[10,'gra']},'What the Water Saw','Reflection','For a few seconds, everything that is done to you is done to them instead',
 'guard',{s:5,ward:.3,k:1.6,v:'mirror'},'You were quite still, and so everything else had to move.');
b('thunderc','stillblade','The Pause Before','#ffe890','After a parry you hit 20% harder for 4 seconds','Perfect Stillness also makes you hit a third harder','Everybody flinches at the noise. You have always minded the quiet more.',{pbuff:1.2},{rage:3},'The Clap of Thunder','Breathe In','Nothing happens. Nothing goes on happening. Then you move, once',
 'nova',{k:1.05,r:6.5,wait:1.1,p:40,v:'thunder'},'You held your breath for a hundred years. Now.');
b('needleeye','deadeye','Needle\'s Eye','#fff8c0','Critical hits come 7% more often from far away, and do 15% more','Heartseeker hits a fifth harder','You are not looking at them. You are looking at where they are going to be sorry.',{fcrit:.07,critd:1.15},{w:2.4},'The Arrow Already There','Hold','The world gets very slow and very clear. One shot goes through everything and does not come back',
 'line',{k:1.1,w:1.5,v:'arrow'},'You let it go before you drew it. It had been on its way all your life.');
b('hunterh','deadeye','Long Hunt','#e0b880','Lords and anything big take 10% more from you','Heartseeker\'s mark lasts twice as long','You have followed it for three days. It has started to slow down so you can keep up.',{big:1.1},{mark:6},'The Hunt That Ends','Run It Down','Mark the biggest thing here. For a while every bolt you loose finds the same place',
 'form',{s:11,dm:1.2,markall:1,echo:.35,v:'hunt'},'The King asked for a hunt that never ended. You were always going to be the other kind.');
b('clockwork','trapper','Clockwork','#e8c890','You can keep three more snares, and they bite 15% harder','Iron Jaws sets four','It is all springs, in the end. So are people.',{traps:3,trap:1.15},{trap:4},'The Works','Wind It Up','Snares go off all over the ground, one after another, tick, tick, tick',
 'mines',{k:1,n:12,r:7,v:'gears'},'You built a very small machine for keeping people safe. It has got out of hand.');
b('gamekeep','trapper','Gamekeeper','#a0c890','Foes caught in a snare take 25% more for 6 seconds','Iron Jaws costs 1 less Focus','You never wanted to hurt anything. You wanted it to stay where it was.',{snared:1.25},{c:2},'The Fence Around the World','Closed Season','A wire you cannot see goes tight. Everything inside it is held, and hurts for pulling',
 'vortex',{k:1,s:4,r:8,v:'wire'},'This far. That was all you ever asked of anybody.');
b('squall','stormstring','Squall','#90b0ff','Strikes come 7% faster','Hail is four bolts','You do not count them any more. They arrive.',{haste:1.07},{hits:4},'The Weather','Rain','It starts as one bolt. Then it does not',
 'rain',{k:1,n:22,v:'arrows'},'You looked up, and it was all yours, and it was coming down.');
b('conductor','stormstring','Conductor','#c0a0ff','Critical hits jump to another foe for 40% of the damage','Hail shakes balance twice as hard','Hold it up high. Higher than that.',{jump:.4},{p:7},'The Tall Thing in the Field','Come Down','You point at the sky. It has been meaning to have a word',
 'chain',{k:1.05,n:10,p:6,v:'storm'},'Everybody else lay down flat. You stood up.');
b('shepherd','caller','Shepherd','#a0f0ff','You can lead one more husk, and they have 30% more health','Rise, All calls three','They will follow anybody who walks slowly enough.',{pals2:1,palhp:1.3},{pal:3},'The One Who Walks in Front','Everybody, Now','Every husk who ever followed you gets up again, and comes',
 'summon',{k:.82,n:6,s:13,v:'husks'},'You look back, and there they all are. They were always going to come. You only had to ask.');
b('puppeteer','caller','Bad Influence','#ff90c0','Your husks hit 30% harder and strike faster','Rise, All makes your husks strike at once','You did not tell them to. You only said that you would not mind.',{pal:1.3},{palhit:1},'The Worst Idea Anyone Ever Had','Pile On','One enormous husk, made of all the small ones. It is very pleased to see you',
 'summon',{k:.82,n:1,s:13,big:1,v:'giant'},'It has your scarf on. Of course it has.');
b('debt','reaper','Debt Collector','#d0ffb0','You heal another 3% of the damage you deal','Harvest heals you for half of what it does','You keep very good records.',{leech:.03},{leech:.55},'The Balance, Settled','Everything You Owe','You call it in. Life goes out of every foe near you and into you',
 'drain',{k:1,s:5,r:8,heal:.05,v:'threads'},'You close the book. For the first time, both columns are the same.');
b('sandman','reaper','Sandman','#ffe8c0','Foes below a third of their health take 25% more from you','Harvest shakes balance three times as hard','A pinch in each eye. No more than that.',{exe3:1.25},{p:18},'The One They Were Waiting For','Sleep Now','You say it kindly, to whoever is most tired. It is very hard to argue with',
 'execute',{k:1.05,miss:1.2,v:'sand'},'They were never afraid of you. They were afraid that you were not coming.');
b('lucid','dreamwalk','Lucid','#f0d0ff','Skills hit 10% harder and strikes give back 12% more Focus','Sleepwalk also gives you 1 Focus','You looked at your hands. There were the right number. You knew you could do anything.',{skd:1.1,foc:1.12},{stam:1},'The Dreamer Who Knows','Anything You Like','It is your dream. For a while, skills cost nothing and hit harder',
 'form',{s:10,skd:1.35,free:1,v:'dream'},'You could wake up. You could always have woken up. You would like to finish this first.');
b('nightmare','dreamwalk','Night Terror','#9070e0','Foes you hit from hiding are staggered easily, and you hit 7% harder','Sleepwalk also frightens every foe near you','It was under the bed. It was only ever waiting for someone to play with.',{dm:1.07,terror:1.5},{fright:1},'The Thing Under the Bed','Boo','Something very large stands up behind you. It is on your side',
 'summon',{k:.82,n:1,s:12,big:1,v:'terror'},'You looked under there at last. It was so relieved.');
b('cradle','vesper','Cradle Bell','#fff0d0','Healing is 15% stronger, and whoever you heal takes 8% less for 5 seconds','Vesper Bell also clears what ails everyone','Not loud. You only ring it loud enough to be sure somebody is there.',{heal:1.15,calm:.92},{cleanse:1,heal:[4,6,'hrt']},'The Last Bell of the Day','All\'s Well','Twelve o\'clock, and all\'s well. While it rings, it is',
 'zone',{s:9,r:8,heal:.05,safe:.7,el:'',v:'bell'},'You ring it, and wait. From a very long way off, something rings back.');
b('matins','vesper','Morning Bell','#ffd890','Skills hit 10% harder, and your heals give back 5% stamina','Vesper Bell also makes everyone hit harder for 6 seconds','Up. Come on. Up. There is a whole day out there and it is not going to do itself.',{skd:1.1,hst:1},{pr:6},'The Bell That Woke the World','Up, Up, Up','Everybody on your side gets their breath, their Focus and their nerve back, all at once',
 'rally',{s:11,pr:1.3,heal:.35,k:.55,v:'dawnbell'},'It was the first sound anybody ever heard. You are only repeating it.');
b('riverbell','warbell','Flood Warning','#80c0e0','Every foe you hit is pushed about more easily: 30% more balance damage','Alarum hits a third harder','High ground. Go. Do not stop for the good plates.',{poa:1.3},{dc:[3,8]},'The Night the River Came','High Water','A wall of water, knee deep, then neck deep, straight through the middle of them',
 'line',{k:1,w:4.4,p:40,v:'wave'},'You rang and rang, that night. Everybody got out. You never did find out who rang for you.');
b('tocsin','warbell','Tocsin','#ff8060','You hit 7% harder, and 3% more for each foe close to you','Alarum lasts twice as long','It only has one note. It means now.',{dm:1.07,many:.03},{pr:13},'The Whole Town Awake','Everybody Out','They come running with ladders and buckets and a surprising number of pitchforks',
 'summon',{k:.82,n:5,s:12,v:'town'},'You only ever wanted somebody to come. Listen to them all.');
b('graveside','knell','Graveside','#a090d0','Foes below half health take 10% more, and each kill heals you for 4% of your health','Death Knell costs 1 less Focus','You stand at the back. You always stay until everyone else has gone.',{exe:1.1,kheal:.04},{c:2},'The Friend at Every Funeral','One for Each Year','You toll, slowly, for the one in front of you. Each stroke is heavier',
 'pulse',{k:1.05,n:6,r:5.5,grow:1,v:'grave'},'You have rung for strangers all your life. Not one of them was ever a stranger, by the end.');
b('hollowbell','knell','Bell Without a Tongue','#9ad0c0','You take 7% less, and marked foes take 10% more from you','Death Knell hits every foe near','It makes no sound at all. Everything stops to listen to it.',{tk:.93,mk:1.1},{tg:'foes',dc:[3,7]},'The Silence After','Hold Your Tongue','No sound at all. Everything near you holds quite still, and cannot remember how to be brave',
 'still',{s:5,r:9,k:.6,v:'silent'},'They took the tongue out, so that it could never ring again. It has been saying so ever since.');
b('winepress','redreap','Winepress','#d04060','You heal another 3% of the damage you deal, and 6% more health','Red Sheaf heals you for half of what it does','It all goes in. It comes out as something you can live on.',{leech:.03,hp:1.06},{leech:.55},'The Good Year','The Pressing','Everything near is dragged to one spot and squeezed. You drink what comes out',
 'vortex',{k:1,s:2.6,r:9,heal:.3,v:'wine'},'There was one good year. You have been trying to get back to it with your bare hands.');
b('redscythe','redreap','Poppy Field','#ff5050','Bleeding foes take 18% more from you','Red Sheaf\'s bleed lasts three times as long','They only grow where the ground has been turned over.',{gore:1.18},{bleed:6},'What Grows Afterward','In Rows','Red flowers come up under every foe, in very straight lines, very fast',
 'rain',{k:1.05,n:16,el:'bleed',v:'poppies'},'Nobody plants them. They are just how the ground says that it remembers.');
b('crow','blighter','Scarecrow\'s Friend','#c0b070','Foes hit you 7% softer, and marked foes take 12% more from you','Blightfall marks twice as long','The crows are not frightened of you. The crows have invited you to things.',{tk:.93,mk:1.12},{mark:5},'The Parliament','A Murder','Crows. All of them. They have been discussing it, and they have come to a decision',
 'rain',{k:1.05,n:20,el:'mark',v:'crows'},'They remember every face. They have remembered yours very kindly.');
b('rot','blighter','Soft Rot','#90a040','Bleeds and burns bite 40% deeper','Blightfall also leaves every foe bleeding','It is not the end of anything. Ask a mushroom.',{dotp:1.4},{bleed:5},'The Patient Ground','Back to Earth','The ground opens its mouths, politely, and starts to eat',
 'plague',{k:1.1,s:9,r:9,v:'spores'},'Everything comes to you, sooner or later. You have learned to be a good host.');
b('stormmill','miller','High Wind','#90e0ff','You run 5% faster, stamina is 15% bigger, and you hit 5% harder','Mill Wheel is six turns','They built you to grind corn. There is no corn.',{spd:1.05,st:1.15,dm:1.05},{hits:6,w:.38},'The Wind Itself','Round and Round','You spin, and you do not stop, and everything comes with you',
 'whirl',{k:1.35,s:6,r:4.6,v:'wind'},'It was so still, for so long. You had forgotten what it felt like to be let off.');
b('undertow','miller','Undertow','#6090c0','Skills that drag foes hit them 25% harder, and you hit 4% harder','Mill Wheel drags twice as far and slows','You cannot see it from the bank.',{pullp:1.25,dm:1.04},{pull:6,chill:1},'The Place Where the River Turns','Down','A hole opens in the middle of everything. It is very polite. It takes everyone in turn',
 'vortex',{k:1.15,s:3.4,r:10,v:'maelstrom'},'Things have always ended up with you. You used to think it was bad luck.');
b('inferno','firekeep','No Smoke','#ff7830','Lanterns burn 20% hotter, and burning foes take 8% more','Brazier plants three','It is a perfectly controlled fire. You are controlling it perfectly.',{lan:1.2,hot:1.08},{lan:3},'The Street on Fire','All the Lamps at Once','Every lamp you ever lit comes on, wherever a foe is standing',
 'mines',{k:1.05,n:12,r:8,el:'burn',v:'lamps'},'You were only supposed to light the one street.');
b('pilot','firekeep','Pilot Light','#a0d8ff','You can keep one more lantern, and strikes give back 15% more Focus','Brazier costs 1 less Focus','Blue, and very small, and never once gone out.',{lans:1,foc:1.15},{c:2},'The Flame That Does Not Go Out','Follow Me','A small blue flame walks beside you, and it is hotter than it looks',
 'form',{s:11,dm:1.12,aura:.55,v:'blueflame'},'They all went out, one by one, all over the country. You checked your pocket.');
b('fogman','gloaming','Fogman','#b8c0d8','You take 6% less, and foes notice you from less far','Long Dusk also hides you','You always walked home the long way. Nobody ever saw you do it.',{tk:.94,shy:.75},{hide:1},'The Hour With No Name','Between','It is not day and it is not night, and nothing in it can find its feet',
 'still',{s:5.5,r:10,k:.55,el:'chill',v:'fog'},'There is a minute that belongs to nobody. You have had the key to it all this time.');
b('longshadow','gloaming','Long Shadow','#7078d0','Chilled foes take 12% more, and critical hits come 5% more often','Long Dusk plants three','It gets everywhere before you do.',{cold:1.12,crit:.05},{lan:3},'The Shadow With Somebody Attached','Four in the Afternoon','Your shadow gets up off the ground, stretches, and goes to work',
 'mirror',{s:11,n:1,k:.82,v:'shadow'},'It has been following you around for years. You ask it, for once, where it would like to go.');
b('lighthouse','glarer','Lighthouse','#ffffe0','Skills hit 10% harder, and reach further','Glare hits half as hard again','Here are rocks. Here are rocks. Here are rocks.',{skd:1.1},{dc:[3,6]},'The Light at the End','Sweep','One long beam goes all the way round, like it used to, and everyone it touches wishes that it had not',
 'beam',{k:1.2,s:4.5,v:'beam'},'There was never anybody out there. You kept it lit in case. There was always somebody out there.');
b('noonlamp','glarer','Noon','#ffd040','You hit staggered foes 18% harder, and Focus comes back faster from finishing blows','Glare also marks everyone','Straight up, no shadows, nowhere to stand.',{stg:1.18,finfo:1},{mark:3},'Twelve O\'Clock','High','The light goes straight up and straight down. Nothing in it can keep its balance',
 'nova',{k:1,r:8,p:80,el:'mark',v:'noon'},'You always hated the dusk. You never told anybody. You lit it, every night, all the same.');
// ---------- what it adds up to. Shares multiply, everything else adds
const MUL=new Set(['heal','blk','hv','hpo','dot','dotp','hot','roll','far','trap','pal','palhp','tk','dm','skd','st','foc','ward','big','exe','exe3','cold','gore','sick','mk','stg','lan','critd','amb','shy','hp','long','sip','spd','haste','gl','parp','poa','pbuff','snared','skp','pullp','terror','calm','chl']),memo={},NONE={};
export const subF=P=>{if(!P||!P.sub)return NONE;const k=P.sub+(P.br||'');if(memo[k])return memo[k];const o={...SUB[P.sub]?.f},q=P.br&&BR[P.br]?.p==P.sub?BR[P.br].f:null;for(const i in q)o[i]=MUL.has(i)?(o[i]??1)*q[i]:(o[i]||0)+q[i];return memo[k]=o};
// The skill as you know it now: a branch changes the one your path gave you
export const skOf=(P,k)=>P?.br&&SK[k+'_'+P.br]||SK[k];
export const branchesOf=p=>Object.keys(BR).filter(k=>BR[k].p==p),pathsOf=c=>Object.keys(SUB).filter(k=>SUB[k].cls==c);
export const ultOf=P=>P?.fin&&P.br&&ULT[P.br]?.u?ULT[P.br]:null;
export const canPath=P=>P.lv>=PATH_AT&&!P.sub,canBranch=P=>P.lv>=BR_AT&&!!P.sub&&!P.br,canFin=P=>P.lv>=FIN_AT&&!!P.br&&!P.fin;
export const className=P=>P.fin&&ULT[P.br]?ULT[P.br].fn:P.br&&BR[P.br]?BR[P.br].n:P.sub&&SUB[P.sub]?SUB[P.sub].n:CLS[P.cls].n;
// Up to four skills in hand
export const inHand=P=>{const all=P.sk.filter(k=>k!='strike'),l=(P.on||[]).filter((k,i,a)=>all.includes(k)&&a.indexOf(k)==i);return(P.on?l:all).slice(0,SLOTS)};
export{SUB};
