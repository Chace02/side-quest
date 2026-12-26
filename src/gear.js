// Armor in four pieces, what a full set wakes up, perks, mastery, named things to find, and what can be built at home
import {ARMOUR,CHARMS,LANDS} from './data.js';import {TRAITS} from './data.js';
export const SL=['h','c','g','b'],SLN={h:'Helm',c:'Chest',g:'Gloves',b:'Boots'},SHARE={h:.2,c:.45,g:.15,b:.2};
const N4=(p,h,c,g,b)=>[p+' '+h,c,p+' '+g,p+' '+b];
export const PNAME={coat:N4('Quilted','Cap','Quilted Coat','Mittens','Slippers'),mail:N4('Watchman\'s','Helm','Watchman\'s Mail','Gauntlets','Boots'),waxed:N4('Waxed','Hood','Waxed Cloak','Gloves','Boots'),hide:N4('Staghide','Mask','Staghide','Gloves','Boots'),vest:N4('Vespers','Veil','Vespers Robe','Gloves','Sandals'),wall:N4('Shieldwall','Helm','Shieldwall Plate','Gauntlets','Greaves'),inked:N4('Inkproof','Hood','Inkproof Robe','Gloves','Shoes'),apron:N4('Cinder','Mask','Cinder Apron','Gloves','Boots'),mantle:N4('Dusk','Crown','Dusk Mantle','Gloves','Boots'),briar:N4('Briar','Helm','Briar Mail','Gauntlets','Boots'),bellp:N4('Bell-silver','Helm','Bell-silver Plate','Gauntlets','Greaves'),vigil:N4('Vigil','Helm','Plate of the Long Vigil','Gauntlets','Greaves'),tidec:N4('Moonscale','Hood','Moonscale Coat','Gloves','Waders'),kilnp:N4('Kiln','Helm','Kiln Plate','Mitts','Boots'),sunm:N4('Sunforged','Helm','Sunforged Mail','Gauntlets','Greaves'),nightc:N4('Night-sky','Hood','Night-sky Cloak','Gloves','Boots'),hornh:N4('Old Horn','Helm','Old Horn Harness','Gloves','Boots')};
// What all four together do
export const POWER={coat:'Flasks heal 15% more',mail:'Blocking costs 20% less stamina',waxed:'Bleeds, burns and chills fade twice as fast',hide:'Rolls cost a third less',vest:'You heal slowly, all the time',wall:'You take 5% less from everything',inked:"One hit in six slides right off you",apron:'Whoever hits you catches fire',mantle:'You hit 6% harder, and are luckier in every choice',briar:'Whoever hits you bleeds',bellp:'A parry leaves you a ward worth 10% of your health',vigil:'Blocking costs a quarter less stamina',tidec:'Stamina comes back 18% faster',kilnp:'Fire does nothing to you',sunm:'You hit 7% harder',nightc:'Focus comes back three times as fast by itself',hornh:"You hit lords and anything big 10% harder"};
export const SETN={coat:'Quilted',mail:'Watchman\'s',waxed:'Waxed',hide:'Staghide',vest:'Vespers',wall:'Shieldwall',inked:'Inkproof',apron:'Cinder',mantle:'Dusk',briar:'Briar',bellp:'Bell-silver',vigil:'Long Vigil',tidec:'Moonscale',kilnp:'Kiln',sunm:'Sunforged',nightc:'Night-sky',hornh:'Old Horn'};
// One of each, in a house by itself
export const UNIQ={
 u0:{n:'The Thirteenth Cloak',s:'c',look:'waxed',red:.07,d:'Foes notice you from a quarter less far',l:"This cloak was hanging in an old house, on the thirteenth peg. It fits you perfectly."},
 u1:{n:'The Bellfounder\'s Ears',s:'h',look:'bellp',red:.03,d:'You have a little longer to parry',l:"The bellfounder wore these because his bells were so loud. They have thick padding inside."},
 u2:{n:'The Deserter\'s Boots',s:'b',look:'hide',red:.03,d:'You run 7% faster',l:"A soldier left his post and slept next to these boots for eleven years. Then he put them on and went back."},
 u3:{n:'The Proofreader\'s Gloves',s:'g',look:'inked',red:.024,d:'Skills hit 7% harder',l:"One finger is stained with blue ink. She was right about the mistake that she found."},
 u4:{n:'Grandmother\'s Mittens',s:'g',look:'coat',red:.024,d:'Flasks heal 12% more',l:"A grandmother knitted these and tied them together with string, so that nobody could lose one."},
 u5:{n:'The Gardener\'s Hat',s:'h',look:'sunm',red:.034,d:'Strikes give back 12% more Focus',l:"The gardener put white flowers around this hat. They only open when it's dark."}};
export const setOf=id=>UNIQ[id]?UNIQ[id].look:id.split('.')[0],slotOf=id=>UNIQ[id]?UNIQ[id].s:id.split('.')[1];
export const okPiece=id=>typeof id=='string'&&(Object.hasOwn(UNIQ,id)||/^\w+\.[hcgb]$/.test(id)&&Object.hasOwn(PNAME,id.split('.')[0]));
export const pieceOf=id=>{const u=UNIQ[id];if(u)return{...u,id,set:'',slot:u.s};const[k,s]=id.split('.'),a=ARMOUR[k];return{id,set:k,slot:s,look:k,n:PNAME[k][SL.indexOf(s)],red:a.red*SHARE[s],l:s=='c'?a.l:'',lord:a.lord!=null}};
export const four=k=>SL.map(s=>k+'.'+s);
export const wornN=(P,k)=>SL.filter(s=>P.wr[s]==k+'.'+s).length,wears=(P,id)=>P.wr?.[slotOf(id)]==id,pairs=P=>new Set(SL.map(s=>P.wr[s]).filter(i=>i&&!UNIQ[i]).map(setOf).filter(k=>wornN(P,k)>1)).size>0;
// The rest of the game only asks which set is awake. It is, when all four are on
export const wake=P=>{const k=P.wr?.c&&!UNIQ[P.wr.c]?setOf(P.wr.c):'';P.ar=k&&wornN(P,k)==4?k:'';return P};
export const FOUND=[['coat','mail'],['waxed','bellp'],['mail','vigil'],['waxed','tidec'],['kilnp','briar'],['sunm','vigil']];
// What others see: the look you chose for a part, or else what is on it
export const lookWr=P=>{const o={};for(const s of SL){const k=P.lk?.[s];o[s]=k=='-'?'':k&&P.ars?.includes(k)?k:P.wr?.[s]||''}return o};
export const packWear=P=>P.hid?'':SL.map(s=>lookWr(P)[s]).join('/'),openWear=t=>{const a=String(t||'').split('/'),o={};SL.forEach((s,i)=>o[s]=okPiece(a[i])&&slotOf(a[i])==s?a[i]:'');return o};
// ---------- perks. Every fourth level, one of two
export const PERK_AT=[4,8,12,16,20,24];
export const PERKS=[
 [['thick','Thick Skin','10% more health'],['light','Light Feet','Rolls cost 15% less stamina']],
 [['sharp','Sharp Eye','5% more critical hits'],['stead','Steady Guard','Blocking costs 20% less, and parries are a little easier']],
 [['breath','Deep Breath','12% more stamina'],['clear','Clear Head','Strikes give back 20% more Focus']],
 [['sipper','Good Swallow','Flasks heal 20% more'],['hardy','Hard to Kill','Take 10% less while below 40% health']],
 [['bane','Lord\'s Bane','7% more damage to lords and anything big'],['crowd','Crowd Breaker','9% more damage to ordinary foes']],
 [['last','Not Tonight','Once between fires, a killing blow leaves you on a quarter of your health'],['fin','Good Finish','Finishing moves hit 25% harder']]];
export const perk=(P,k)=>(P.pk||[]).includes(k),perkDue=P=>PERK_AT.findIndex((l,i)=>P.lv>=l&&!PERKS[i].some(p=>perk(P,p[0])));
// ---------- mastery: use a kind of weapon and it gets used to you
export const RANKS=[12,36,80,150,260],RANKN=['New to it','Handy','Practiced','Skilled','Expert','Master'];
export const rankOf=(P,k)=>{const n=P.mas?.[k]||0;let r=0;while(r<5&&n>=RANKS[r])r++;return r};
export const ENDER={blade:['Shield rush','The third blow of a combo shoves, and shakes balance twice as hard'],axe:['Full circle','The third blow of a combo hits everything around you'],twin:['Five feathers','The third cut of a combo becomes three'],great:['Long shadow','The third blow of a combo sends a wave along the ground'],staff:['Split star','The third shot of a combo splits into three'],bow:['Straight through','The third bolt of a combo goes through everything'],spear:['Long reach','The third thrust of a combo reaches 50% farther'],hammer:['Ringing ground','The third blow of a combo shakes the ground around it']};
// ---------- a prize in every place that has a name
const PW=(n,tr,l)=>({n,tr,l});
export const TOWERW=[PW('One Eye on a Spot','starry',"The King paid a man to count the stars. This weapon belonged to him."),PW('The Missing Bell','poise',"People melted down the bell from the tower to make this. It's very quiet now."),PW('Fourth Fire','ward',"The soldiers were saving this for the day when everybody could go home."),PW('On Loan to the King','tide',"The King borrowed this from the library a hundred years ago, and he never gave it back."),PW('One Good Push','burn',"The kiln-master thought that he could push the sun with enough heat. This was his."),PW('The Stool by the Bed','leech',"This is a leg from the stool next to Princess Nell's bed. Somebody sat there for thirteen nights.")];
export const RINGW=[PW('Hollis\'s Winning Blow','giant',"Dame Hollis was winning her fight when she fell asleep. She'd like everybody to know that."),PW('Anselm\'s Last Word','quiet',"Brother Anselm always fell asleep before the end of his prayers."),PW('Five More Minutes','frost',"\"Five more minutes,\" said Sergeant Ives, when you took this away from him."),PW('The Closed Book','starry',"This belonged to a knight who loved books. Be polite to it, or it bites."),PW('Still Smoking','burn',"This weapon is still smoking. Ser Corbin says that he did it on purpose."),PW('The Queen\'s Regards','keen',"The Queen's Champion carried this for her. He never stopped working for her, even after she died.")];
const lo={rec:1,pz:1};Object.assign(CHARMS,{
 yawn:{n:'The Yawn',d:'Every 10 seconds, your next hit stops an ordinary foe in its tracks',l:"If you look at this charm for too long, you'll yawn. Everybody in the village has tried it.",...lo},
 ringn:{n:'Wedding Ring Number Nine',d:'6% more health, and flasks heal 8% more',l:"This village had a wedding every week. Everybody who lived there has worn this ring.",...lo},
 bolto:{n:'The Outside Bolt',d:'Blocking costs 20% less stamina',l:"The soldiers used to knock on this door and tell their families that they were safely locked in for the night.",...lo},
 slip:{n:'Errata Slip',d:'A skill that kills gives back 1 Focus',l:'For "dead", read "resting".',...lo},
 place:{n:'Your Place Card',d:'The first blow after each fire does nothing to you',l:"The farmers put a card with your name on it at the harvest table. They made one for everybody.",...lo},
 curt:{n:'Blackout Curtain',d:'Take 15% less for 2 seconds after a roll',l:"Ellen the cook hung this over her window. She managed to sleep for four whole minutes.",...lo},
 // ---------- for people who saw their own story to the end
 k_knight:{n:'The Released Oath',d:'Every ward you gain is 40% bigger',l:"Dame Orla has signed this paper, so you've been set free from your old promise.",...lo},k_brute:{n:"Heartwood Ring",d:'Heavy blows cost a third less stamina',l:"This ring is made from the heart of an old tree. You can count its years in the wood.",...lo},k_thief:{n:'The One Shiny Thing',d:'8% more critical hits',l:"You stole this a long time ago, and you gave it back. Then the owner gave it to you as a present.",...lo},k_witch:{n:'The Good Kettle',d:'Strikes give back 25% more Focus',l:"This is your favorite kettle. The water in it is always nearly ready.",...lo},k_duelist:{n:'The Thrown Glove',d:'Your Edge can go up to 7',l:"Somebody threw down this glove to challenge you to a duel. You finally picked it up.",...lo},k_fletcher:{n:'White Feather',d:'Every fifth shot hits 60% harder',l:"This feather fell from very high up. You caught it before it touched the ground.",...lo},k_waker:{n:'The Little Bell',d:'Your husks have 50% more health and hit 15% harder',l:"Your husks come when you ring this bell. They always wanted somebody to ask them.",...lo}});
export const TOWNC=['yawn','ringn','bolto','slip','place','curt'];
// ---------- home
export const HOMEB={
 shop:{n:'A proper workshop',d:'Work by the smith and the tailor costs 15% fewer glimmers',c:{iron:14,bone:6}},
 beds:{n:'More garden beds',d:'Twice as much to pick',c:{bone:10,thread:8,herb:6}},
 pot:{n:'A kitchen',d:'Flasks heal 8% more',c:{iron:10,wax:8,herb:10}},
 shelf:{n:'A shelf of books',d:'8% more experience',c:{thread:14,wax:12}},
 barn:{n:'A stable',d:'Your stag runs 15% faster',c:{iron:12,thread:14,bone:8}},
 wall:{n:'A trophy wall',d:'1% more damage for every lord you have put to sleep',c:{iron:18,bone:16,wax:8},n1:1},
 lamps:{n:'Lanterns in the trees',d:"It finally looks like home",c:{wax:16,thread:6}}};
export const built=(P,k)=>!!P.hb?.[k];
// Regions of a land where everything is bigger than you, for now
export const DANGER={hp:1.75,at:1.42};
export const LIMIT=[3,4,6,7,9,10];
