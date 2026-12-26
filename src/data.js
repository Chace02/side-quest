// Rest a While: the world. Everything here is original to this game.
export const STATS={vig:['Vigor',"How much health you have"],mig:['Might','Heavy blows, lifting, breaking'],gra:['Grace','Quick hands, critical hits, stamina'],wit:['Wits','Spells, lore, noticing things'],hrt:['Heart',"Healing, courage, talking to people"]};
export const CLS={
 knight:{n:'Knight',d:"You use a shield and wait for the right moment. You swore to protect people, and you still mean it.",how:'Shield and guard',main:'mig',st:{vig:14,mig:14,gra:10,wit:8,hrt:12},sk:['bash','oath'],grow:['mig','vig','hrt'],die:[1,8],types:['Sword','Longsword','Mace']},
 brute:{n:'Woodcutter',d:"You used to cut down trees for a living. You're big, you're strong, and you hit very hard.",how:'Big, slow, heavy hits',main:'mig',st:{vig:15,mig:16,gra:9,wit:8,hrt:10},sk:['cleave','heartwood'],grow:['mig','vig','gra'],die:[1,10],types:['Axe','Greataxe','Maul']},
 thief:{n:'Magpie',d:"You're a thief who likes shiny things. You're quick, you're quiet, and you use poison.",how:'Quick cuts and poison',main:'gra',st:{vig:12,mig:11,gra:16,wit:12,hrt:9},sk:['twin','vanish'],grow:['gra','vig','wit'],die:[1,8],types:['Knives','Daggers','Hooks']},
 witch:{n:'Hedge witch',d:"You live alone in the woods and make very strong tea. You know a lot of small, useful spells.",how:'Fire, frost and healing',main:'wit',st:{vig:11,mig:8,gra:11,wit:16,hrt:14},sk:['ember','mend'],grow:['wit','hrt','vig'],die:[1,8],types:['Staff','Branch','Lantern-staff']},
 duelist:{n:'Duelist',d:"You're a careful fighter. Every parry and clean dodge builds up your Edge, and then you spend it on big attacks.",how:'Defend well, then finish',mo:'knight',main:'gra',st:{vig:13,mig:12,gra:16,wit:9,hrt:10},sk:['flourish','lastword'],grow:['gra','vig','mig'],die:[2,4],types:['Greatsword','Long Blade','Claymore']},
 fletcher:{n:'Fletcher',d:"You make arrows and traps. You catch your enemies in snares, and then you shoot them from far away.",how:'Traps and range',mo:'archer',main:'gra',st:{vig:12,mig:10,gra:16,wit:13,hrt:9},sk:['snare','pin'],grow:['gra','wit','vig'],die:[1,9],types:['Crossbow','Arbalest','Hunting Bow']},
 waker:{n:'Waker',d:"You used to be a husk, until you finally had one good nap. Now other husks follow you and fight for you.",how:'Husks fight for you',mo:'seer',main:'wit',st:{vig:14,mig:9,gra:10,wit:16,hrt:13},sk:['call','sap'],grow:['wit','vig','hrt'],die:[1,7],types:['Bone Staff','Crook','Shepherd\'s Staff']}
};
// Skills. c: stamina, tg: foe|foes|ally|self|party, d: dice, m: stat that adds, p: poise damage
export const SK={
 strike:{n:'Strike',c:1,tg:'foe',w:1,p:5,d:'A clean hit with your weapon'},
 bash:{n:'Shield Bash',c:2,tg:'foe',dc:[1,8],m:'mig',p:15,d:'Light damage, badly shakes balance',a:'bash'},
 oath:{n:'Oath',s:'Ward for everyone',c:1,tg:'party',ward:[5,'hrt'],d:'Everyone gains a ward that soaks damage',a:'cast'},
 sweep:{n:'Sweeping Cut',c:2,tg:'foes',dc:[1,8],m:'mig',p:5,d:'Hits every foe',a:'spin'},
 challenge:{n:'Challenge',s:'Foes go for you. Gain a ward',c:1,tg:'self',taunt:2,ward:[5,'vig'],d:'Foes go for you. Gain a ward',a:'cheer'},
 sunder:{n:'Sunder',c:2,tg:'foe',w:1,p:8,mark:3,d:"A weapon attack. The foe takes a third more damage for a while",a:'heavy'},
 rally:{n:'Rally',c:2,tg:'others',stam:1,heal:[1,6,'hrt'],d:'Everyone near heals a little and gains 1 Focus',a:'cheer'},
 lastlight:{n:'Last Light',c:4,tg:'foe',dc:[4,8],m:'mig',p:20,d:"One swing with all of your strength",a:'heavy'},
 cleave:{n:'Cleave',c:2,tg:'foes',dc:[1,8],m:'mig',p:6,d:'Hits every foe',a:'spin'},
 heartwood:{n:'Heartwood',s:'Costs health, hit harder',c:1,tg:'self',rage:3,hurt:3,d:'Lose a little health. Hit a third harder for a while',a:'cheer'},
 fell:{n:'Fell',c:3,tg:'foe',dc:[3,8],m:'mig',p:14,d:"A slow, very powerful chop",a:'heavy'},
 bark:{n:'Barkskin',c:1,tg:'self',ward:[8,'vig'],d:'A thick ward for yourself',a:'cast'},
 stump:{n:'Stump',c:2,tg:'foe',w:1,p:16,slow:1,d:"A weapon attack at the knees. Shakes balance hard",a:'heavy'},
 secondwind:{n:'Second Wind',c:1,tg:'self',heal:[2,6,'vig'],once:1,d:'Heal yourself. Slow to come back',a:'cheer'},
 timber:{n:'Timber',c:4,tg:'foes',dc:[3,8],m:'mig',p:14,d:"A whole tree falls on every foe",a:'spin'},
 twin:{n:'Twin Cuts',c:2,tg:'foe',w:.65,hits:2,p:3,bleed:2,d:'Two fast cuts that leave a bleed',a:'dual'},
 vanish:{n:'Vanish',s:'Hide. Next hit is critical',c:1,tg:'self',hide:1,d:'Foes lose sight of you. Your next hit is critical',a:'dodge'},
 venom:{n:'Nightshade',c:1,tg:'foe',bleed:4,p:2,dc:[1,4],m:'gra',d:"A small cut with a lot of poison",a:'throw'},
 knives:{n:'Fan of Knives',c:2,tg:'foes',dc:[1,6],m:'gra',p:3,bleed:1,d:'Hits every foe and leaves them bleeding',a:'throw'},
 trip:{n:'Trip',c:1,tg:'foe',dc:[1,4],m:'gra',p:14,d:"Little damage, but the foe stumbles",a:'dodge'},
 pocket:{n:'Pick Pocket',c:1,tg:'foe',dc:[1,4],m:'gra',p:1,steal:1,once:1,d:"Steal some glimmers from a foe during a fight",a:'stab'},
 thousand:{n:'Thousand Feathers',c:4,tg:'foe',w:.58,hits:5,p:3,d:"Five very fast cuts",a:'dual'},
 ember:{n:'Ember',c:2,tg:'foe',dc:[2,6],m:'wit',p:5,burn:2,d:'Fire that keeps burning',a:'cast'},
 mend:{n:'Mend',c:2,tg:'ally',heal:[2,6,'hrt'],d:'Heal yourself or a friend',a:'raise'},
 frost:{n:'Hoarfrost',c:2,tg:'foes',dc:[1,6],m:'wit',p:7,chill:1,d:'Hits every foe and makes them hit softer',a:'cast'},
 veil:{n:'Moth Veil',s:'Bigger ward for everyone',c:2,tg:'party',ward:[6,'wit'],d:"Moths land on everyone and soak up damage",a:'raise'},
 drowse:{n:'Lullaby',c:2,tg:'foe',dc:[1,4],m:'wit',p:20,d:"A gentle spell that shakes a foe's balance hard",a:'raise'},
 tea:{n:'Strong Tea',s:"Heal everyone and cure bad effects",c:1,tg:'party',heal:[1,6,'hrt'],once:1,cleanse:1,d:"Heals everyone and cures bleeds, burns and chills. Slow to come back",a:'raise'},
 starfall:{n:'Starfall',c:4,tg:'foes',dc:[3,8],m:'wit',p:12,d:"Stars fall from the sky onto every foe",a:'cast'},
 flourish:{n:'Flourish',c:1,tg:'foe',w:.7,p:4,edge:1,d:'A light cut that adds 1 Edge'},
 lastword:{n:'Last Word',c:2,tg:'foe',w:1.1,p:8,spend:.33,s:'Spends all your Edge',d:'Spends all Edge. Each point adds a third more damage',a:'heavy'},
 lunge:{n:'Lunge',c:2,tg:'foe',w:1.35,p:12,edge:1,d:"A long thrust that shakes balance and adds 1 Edge",a:'stab'},
 poiseup:{n:'Still Water',c:1,tg:'self',edge:2,ward:[4,'gra'],s:'2 Edge and a ward',d:"Take a deep breath. Gain 2 Edge and a small ward",a:'cheer'},
 riposte:{n:'Riposte',c:1,tg:'self',rip:1,s:'Your counters hit hard',d:'For a few seconds, parries and clean dodges both strike back hard',a:'cast'},
 whirl:{n:'Turning Leaf',c:2,tg:'foes',w:.75,p:6,edge:1,d:'Hits every foe and adds 1 Edge',a:'spin'},
 onecut:{n:'One Cut',c:3,tg:'foe',w:1.45,p:12,spend:.42,s:'Spends all your Edge',d:'Spends all Edge. Each point adds two fifths more damage',a:'heavy'},
 snare:{n:'Snare',c:1,tg:'self',trap:1,s:"Catches the next foe that attacks you",d:'Set a trap. The next foe to attack you takes heavy damage and stumbles',a:'throw'},
 pin:{n:'Pinning Shot',c:2,tg:'foe',w:1,p:8,chill:1,rng:1,d:'A weapon shot that makes them hit softer'},
 volley:{n:'Volley',c:2,tg:'foes',w:.7,p:4,rng:1,d:"One arrow for every foe"},
 firesnare:{n:'Fire Snare',c:2,tg:'self',trap:2,s:'Two traps, set at once',d:'Set two traps at once',a:'throw'},
 hawk:{n:'Hawk Eye',c:1,tg:'foe',dc:[1,4],m:'gra',mark:3,p:2,rng:1,d:"A small attack. The foe takes a third more damage for a while"},
 tarpit:{n:'Tar',c:2,tg:'foes',dc:[1,4],m:'wit',p:12,chill:1,rng:1,d:'Little damage, but every foe stumbles and hits softer'},
 longshot:{n:'Long Shot',c:4,tg:'foe',w:2.6,p:16,rng:1,d:"One very powerful arrow"},
 call:{n:'Call a Husk',c:1,tg:'self',pal:1,s:'Fights beside you',d:"A husk comes to help. It fights beside you and draws foes away",a:'raise'},
 sap:{n:'Drowsy Touch',c:1,tg:'foe',dc:[1,8],m:'wit',p:6,leech:.5,d:"Makes a foe sleepy. You get half the damage back as health"},
 crowd:{n:'Everybody Up',c:3,tg:'self',pal:2,s:'Two husks at once',d:"Two husks come to help at once",a:'raise'},
 cushion:{n:'Pillow Fort',c:1,tg:'party',ward:[4,'wit'],perpal:2,s:'Ward, more for each husk',d:'A ward for everyone, bigger for each husk with you',a:'cast'},
 nudge:{n:'Go On, Then',c:1,tg:'foe',palhit:1,p:0,s:'Husks strike right now',d:'Every husk with you attacks right now',a:'cast'},
 lullall:{n:'Hush',c:2,tg:'foes',dc:[1,5],m:'wit',p:11,d:'Hits every foe and shakes their balance',a:'cast'},
 topple:{n:'Dog Pile',c:3,tg:'foes',dc:[2,8],m:'wit',p:14,burstpal:.45,s:'All foes. Uses up your husks',d:"Your husks all jump on your foes. The more husks you have, the more damage it does. They leave afterward",a:'raise'}
};
// What you can learn: one of each pair at levels 3, 7 and 12
export const LEARN={knight:[['sweep','challenge'],['sunder','rally'],['lastlight','bark']],brute:[['fell','bark'],['stump','secondwind'],['timber','challenge']],thief:[['venom','knives'],['trip','pocket'],['thousand','secondwind']],witch:[['frost','veil'],['drowse','tea'],['starfall','rally']],duelist:[['lunge','poiseup'],['riposte','whirl'],['onecut','secondwind']],fletcher:[['volley','hawk'],['firesnare','tarpit'],['longshot','secondwind']],waker:[['nudge','cushion'],['crowd','lullall'],['topple','mend']]};
export const LEARN_AT=[2,5,9];
export const TRAITS={
 bleed:{n:'Weeping',d:'Strikes leave a small bleed'},burn:{n:'Smoldering',d:'Strikes set a small burn'},leech:{n:'Thirsty',d:'Heal 1 when a strike lands'},
 poise:{n:'Leaden',d:'Strikes shake balance much harder'},keen:{n:'Keen',d:'Critical hits come far more often'},glim:{n:'Gilded',d:'A quarter more glimmers'},ward:{n:'Vigilant',d:'Set out from each fire with a ward'},plain:{n:'Honest',d:'Hits a little harder. No tricks'},
 hunt:{n:'First Blood',d:'A third more damage to foes above two thirds health',lord:1},toll:{n:'Tolling',d:"Every third strike also hits every foe nearby",lord:1},drill:{n:'Drilled',d:'The last strike of a combo hits 50% harder',lord:1},
 echo:{n:'Copied Out',d:'A strike has a one in four chance to happen twice',lord:1},reap:{n:'Reaping',d:'Strikes burn, and a kill gives back 1 Focus',lord:1},noon:{n:'High Noon',d:'Critical hits come often, and heal you',lord:1}
};
// Armor. red: share of every blow it soaks. c: what it costs to make
export const ARMOUR={
 coat:{n:'Quilted Coat',d:'Soaks 7% of every blow',red:.07,c:{thread:5,herb:1}},
 mail:{n:'Watchman\'s Mail',d:'Soaks 13% of every blow, but rolls cost more',red:.13,slow:3,c:{iron:7,thread:2}},
 waxed:{n:'Waxed Cloak',d:'Soaks 6%. Bleeds, burns and chills fade twice as fast',red:.06,c:{wax:5,thread:3}},
 hide:{n:'Staghide',d:'Soaks 10%. Your rolls cost a third less',red:.1,lord:0,l:"The forester who made this armor wore it in the rain for years. It still smells like wet leaves."},
 vest:{n:'Vespers Robe',d:'Soaks 9%. You heal slowly, all the time',red:.09,lord:1,l:"A nun has sewn the words of a hymn inside this robe, so that she'd never forget them."},
 wall:{n:'Shieldwall Plate',d:'Soaks 19% of every blow',red:.19,lord:2,l:"The word \"relieved\" is stamped inside the collar. The soldier who wore it was finally allowed to go home."},
 inked:{n:'Inkproof Robe',d:"Soaks 8%. Sometimes an attack slides right off",red:.08,lord:3,l:"A librarian wore this robe during the flood. Ink and water run right off it."},
 apron:{n:'Cinder Apron',d:'Soaks 10%. Whoever hits you catches fire',red:.1,lord:4,l:"The orchard workers wear these. The pockets on this one are full of apple cores."},
 mantle:{n:'Dusk Mantle',d:'Soaks 13%, and 2 better on every roll',red:.13,lord:5,l:"The inside of this cloak is covered in tiny stars, because somebody missed the night sky."}
};
// What a sleeping lord leaves behind: one dream, which can become one of three things
export const DREAMS=[
 {tr:'hunt',pre:'Antler',ar:'hide',ch:'point'},{tr:'toll',pre:'Bell-bronze',ar:'vest',ch:'hush'},{tr:'drill',pre:'Ninth Watch',ar:'wall',ch:'order'},
 {tr:'echo',pre:'Page-cut',ar:'inked',ch:'page'},{tr:'reap',pre:'Cinder',ar:'apron',ch:'apple'},{tr:'noon',pre:'Sunset',ar:'mantle',ch:'minute'}];
export const CHARMS={
 moth:{n:'Moth in Amber',d:'+6 health',l:"This moth has been stuck in amber since the last night. It was looking for the moon."},
 bell:{n:'Cracked Bell',d:'Stamina comes back a fifth faster',l:"This little bell has a crack in it, but it still rings."},
 thread:{n:'Red Thread',d:'Parries mend you a little',l:"Two friends each tied a piece of this thread to their wrist, so that they'd always find each other."},
 coal:{n:'Warm Coal',d:'Burns you cause last longer',l:"You took this from the first campfire you ever lit. It has never gone cold."},
 acorn:{n:'Iron Acorn',d:'Set out from each fire with a ward',l:"Somebody made this from iron, so that nobody could ever crack it."},
 tooth:{n:'Wolf Tooth',d:'Bleeds you cause are deeper',l:"A wolf lost this tooth. It's sharp, and it still works very well."},
 spoon:{n:'Bent Spoon',d:'Sips heal more',l:"Tam says that this spoon is made of real silver. It isn't."},
 mask:{n:'Smiling Mask',d:'+2 on every Heart roll',l:"This mask is always smiling, even when you don't feel like it."},
 lens:{n:'Scribe\'s Lens',d:'+2 on every Wits roll',l:"A scholar used this glass to read very small letters. It helps you notice small things."},
 glove:{n:'Quarry Glove',d:'+2 on every Might roll',l:"This heavy glove belonged to a stone cutter. There was never a right-hand one."},
 feather:{n:'Rook Feather',d:'+2 on every Grace roll',l:"This feather is so light that it makes your feet feel light too."},
 coin:{n:'Ferryman\'s Coin',d:'Lose only half your glimmers when you fall',l:"A ferryman gave you this coin back. He said that your ride was free."},
 candle:{n:'Stub of Candle',d:'Once between fires, survive a killing blow',l:"This candle has gone out many times, and it has always lit itself again."},
 knot:{n:'Sailor\'s Knot',d:'1 more pip of Focus',l:"Sailors tie these knots for good luck before they go to sea."},
 mirror:{n:'Black Mirror',d:'Counters hit 50% harder',l:"When you blink, the person in this mirror doesn't. It helps you see an attack coming."},
 pillow:{n:'Goose-down Sachet',d:'Every foe you lay to rest mends you a little',l:"This little bag is full of soft feathers. It smells like your bed at home."},
 point:{n:'Antler Point',d:'Hit a quarter harder while a foe is off balance',l:"The huntsman rubbed this piece of antler with his thumb whenever he was worried. It's very smooth.",lord:1},
 hush:{n:'The Last Note',d:'Blocking a blow heals you',l:"This is the last note of the Abbess's prayer. She was afraid to sing it for a hundred years.",lord:1},
 order:{n:'Relief Order',d:'You drink twice as fast',l:"This is the order that lets the Captain's soldiers go home. He kept it in his desk for a hundred years.",lord:1},
 page:{n:'The Torn Page',d:'Skills hit an eighth harder',l:"The Archivist tore out this page and hid it. It explains how to let the sun set.",lord:1},
 apple:{n:'Last Apple',d:'Hit a third harder below a third of your health',l:"Will took one bite of this apple before he fell asleep. It was the first one in a hundred years that tasted good.",lord:1},
 minute:{n:'One More Minute',d:'Once between fires, a killing blow leaves you at a quarter health',l:"The King only ever wanted one more minute with his daughter. He wanted you to have this.",lord:1}
};
// Crafting. Foes drop what they were made of; the campfire does the rest.
export const MATS={bone:['Bone','bones'],thread:['Thread','thread'],iron:['Iron scrap','iron scraps'],wax:['Candle wax','wax'],herb:['Moonherb','moonherbs']};
export const DROP={husk:'bone',gravehand:'bone',reader:'thread',poacher:'thread',cutpurse:'thread',ashling:'herb',lamper:'iron',sentry:'iron',stoker:'iron',paladin:'iron',acolyte:'wax',herald:'wax',inker:'herb',mimic:'iron'};
export const ITEMS={
 poultice:{n:'Poultice',d:"Heals over a third of your health and cures bad effects",c:{herb:2,thread:1},tg:'self'},
 firepot:{n:'Firepot',d:'Burns every foe',c:{wax:2,bone:1},tg:'foes'},
 chime:{n:'Bone Chime',d:'Badly shakes one foe\'s balance',c:{bone:2,iron:1},tg:'foe'},
 smoke:{n:'Smoke Jar',d:'Foes lose sight of you. Your next hit is critical',c:{herb:1,wax:1},tg:'self'},
 oil:{n:'Whetstone Oil',d:'Hit a third harder for a while',c:{iron:1,herb:1},tg:'self'}
};
export const FORGE={bleed:{bone:3,iron:2},burn:{wax:3,iron:2},leech:{herb:3,iron:2},poise:{iron:5},keen:{thread:3,iron:2},glim:{wax:2,thread:3},ward:{thread:2,wax:3}};
export const STITCH={thread:3,wax:2,bone:2},CARRY=3;
// Foes. hp and at are for the first land; both rise as you travel. mv: moves [name, power, beats, extra]
// beats: seconds until each blow lands, so every foe has its own rhythm.
const M=(n,p,b,x={})=>({n,p,b,...x});
export const FOES={
 husk:{n:'Husk',mo:'husk',hp:15,at:6,po:14,mv:[M('Claw',.9,[1.0]),M('Stumble and grab',1.2,[1.45]),M('Flail',.6,[.9,1.35])],l:"Husks are people who have been awake for so long that they've forgotten their own names."},
 lamper:{n:'Lampless Watchman',mo:'guard',hp:21,at:7,po:20,mv:[M('Overhead chop',1.15,[1.3]),M('Shield up',0,[],{ward:7}),M('Shove and cut',.7,[.85,1.55])],l:"He used to light the lamps on this road. He ran out of oil years ago, but he still walks the same path every day."},
 poacher:{n:'Snare Poacher',mo:'stalker',hp:14,at:7,po:12,mv:[M('Quick jab',.8,[.75]),M('Hamstring',.7,[1.05],{bleed:2}),M('Double jab',.6,[.7,1.05])],l:"He hides in the woods and sets traps. He's so tired that he can't tell animals from people anymore."},
 acolyte:{n:'Tolling Acolyte',mo:'seer',hp:14,at:7,po:12,mv:[M('Bell-note',1,[1.5],{mag:1}),M('Soothe',0,[],{heal:7}),M('Low chime',.75,[1.2],{mag:1,all:1})],l:"He sings the evening prayer at the abbey. The evening never ended, so he has never been allowed to stop."},
 gravehand:{n:'Gravehand',mo:'husk',tint:'#9fb8a0',hp:22,at:7,po:18,mv:[M('Spade swing',1.1,[1.25]),M('Grave dirt',.6,[.95],{chill:1}),M('Slow spade',1.6,[2.0],{heavy:1})],l:"She digs graves for people who want to rest. Nobody can die, so all of them are empty."},
 sentry:{n:'Wakeful Sentry',mo:'guard',tint:'#9aa7c8',hp:25,at:8,po:24,mv:[M('Measured cut',1,[1.1]),M('Pommel, cut',.65,[.8,1.5]),M('Shield up',0,[],{ward:9}),M("Drop the gate",1.6,[1.9],{heavy:1})],l:"This soldier has guarded the same spot for a hundred years. Nobody has told him that he can go home."},
 cutpurse:{n:'Barracks Knife',mo:'stalker',tint:'#c9a0a0',hp:18,at:8,po:14,mv:[M('Three quick cuts',.45,[.7,1.0,1.3]),M('Low stab',.9,[.95],{bleed:3}),M('Feint, then cut',1.1,[1.75])],l:"He used to be a soldier, but he ran out of money. Now he robs anybody who walks past."},
 inker:{n:'Ink-drowned Clerk',mo:'seer',tint:'#86b6d6',hp:18,at:8,po:14,mv:[M('Blot',1,[1.35],{mag:1,chill:1}),M('Recite',.7,[1.1,1.9],{mag:1}),M('Footnotes',.7,[1.0],{mag:1,all:1})],l:"He was copying a book when the library flooded. He's covered in ink, and he's still trying to finish."},
 reader:{n:'Lost Reader',mo:'husk',tint:'#8fb0d8',hp:22,at:8,po:16,mv:[M('Swinging tome',1.1,[1.2]),M('Paper cuts',.4,[.7,.95,1.2],{bleed:1}),M('Slam shut',1.5,[1.85],{heavy:1})],l:"She started reading to keep herself awake. She has read every book in the library, and now she's starting again."},
 stoker:{n:'Cinder Stoker',mo:'guard',tint:'#e08a5a',hp:29,at:9,po:24,mv:[M('Hot shovel',1,[1.15],{burn:2}),M('Shovel, shovel',.7,[.9,1.4]),M('Open the grate',.9,[1.7],{all:1,burn:1,mag:1})],l:"He keeps the fires in the orchard burning. He thinks that morning will come if he makes it hot enough."},
 ashling:{n:'Ash Dancer',mo:'stalker',tint:'#e8a070',hp:20,at:9,po:14,mv:[M('Whirl',.5,[.7,1.1,1.5]),M('Spark kick',1,[.85],{burn:2}),M('Held step',1.3,[2.1])],l:"She was dancing at the harvest party when the sun stopped. The music never ended, so she's still dancing."},
 herald:{n:'Sunlit Herald',mo:'seer',tint:'#ffd890',hp:23,at:9,po:18,mv:[M('Proclaim',1,[1.3],{mag:1,burn:1}),M('Bow',0,[],{heal:11}),M('Glare',.8,[1.0,1.6],{mag:1})],l:"His job is to tell everybody what time it is. It has been the same time for a hundred years, but he still shouts it."},
 paladin:{n:'Daybound Knight',mo:'knight',tint:'#e8c67a',hp:32,at:10,po:28,mv:[M('Royal cut',1,[1.0]),M('Cut, turn, cut',.65,[.8,1.3,2.0]),M('Hold the light',0,[],{ward:12}),M('Verdict',1.6,[2.1],{heavy:1})],l:"This knight swore to fight until night came. He didn't know that it never would."},
 mimic:{n:'Hungry Chest',mo:'mimic',hp:30,at:9,po:22,mv:[M('Snap',1.2,[.8]),M('Chew',.5,[.8,1.15,1.5]),M('Lick its hinges',0,[],{heal:6})],l:"It looks like a treasure chest, but it has teeth. It waits for somebody to open it."}
};
// The six lands, in order. Once a lord sleeps, the road behind you closes.
export const LANDS=[
 {k:'wood',n:['the Hollow Wood','the Rook Wood','the Lantern Wood','Thistlewood'],foes:['husk','poacher','lamper'],
  intro:"You've left the last inn behind you. The leaves in this forest have been falling for a hundred years, because it's been the same evening the whole time.",
  lore:["Somebody has cut a mark into this stump for every day without a night. There are more than thirty thousand marks.","A signpost says that the night is four miles away. The arrow points straight up at the sky.","An empty cradle is hanging from a branch. It's still rocking, but there isn't any wind.","A letter from Odile, the innkeeper, asks travelers to be quiet near her inn. She has a guest who's still asleep."],
  lord:{mo:'knight',ti:['the Unrested Stag','Warden of Antlers','Who Hunts the Evening'],hp:98,at:8,po:46,w:'spear',crown:'antlers',tint:'#8f7f74',
   mv:[M('Spear thrust',1,[1.15]),M('Thrust, thrust',.7,[.9,1.6]),M('Antler charge',1.6,[2.0],{heavy:1}),M('Call the hunt',.8,[1.4],{all:1})],
   mv2:[M('Reaching thrust',1.1,[1.7]),M('Three-point goring',.6,[.8,1.2,2.0]),M('Antler charge',1.7,[1.8],{heavy:1}),M('Stampede',.9,[1.0,1.7],{all:1})],
   talk:"What are you doing out here? Nobody's allowed in this forest.",end:"The huntsman lies down in the long grass and falls asleep. Above the trees, you see one star.",
   l:"He's the King's huntsman. The King told him to chase the sun, and he hasn't rested since."}},
 {k:'abbey',n:['Saint Osk\'s Rest','the Tolling Yard','the Abbey of Low Bells','Candlemere'],foes:['gravehand','acolyte','husk'],
  intro:"The abbey's nuns ring the bells for evening prayer. The evening never ends, so they've been ringing for a hundred years.",
  lore:["The nuns carved these headstones for people who wanted to rest. Nobody could rest, so the graves are all empty.","The nuns wrote down every dream that they could remember. The last pages are empty, because they'd forgotten the rest.","You find some flowers with your name on them. They're fresh, so somebody left them here today.","There are forty pairs of slippers under the altar. The nuns put them there for bedtime, and bedtime never came."],
  lord:{mo:'witch',ti:['the Tolling Abbess','Mother of Low Bells','Who Sings the Hour'],hp:122,at:9,po:44,w:'staff',crown:'halo',tint:'#c9c2e0',
   mv:[M('Great bell',1,[1.5],{mag:1}),M('Handbells',.5,[.8,1.2,1.6],{mag:1}),M('Evensong',.7,[1.3],{all:1,mag:1,chill:1}),M('Benediction',0,[],{ward:16})],
   mv2:[M('Cracked bell',1.2,[1.9],{mag:1}),M('Peal',.5,[.7,1.0,1.7,2.0],{mag:1}),M('Toll for the dead',1.6,[2.3],{heavy:1,mag:1}),M('Evensong',.8,[1.0],{all:1,mag:1,chill:1})],
   talk:"Be quiet, please. We're in the middle of a prayer.",end:"One by one, the bells stop ringing. The Abbess is asleep before the last one goes quiet.",
   l:"She leads the abbey. She said a prayer to hold back the night, and she's been sorry about it ever since."}},
 {k:'keep',n:['Vigil Keep','the Barracks of the Ninth Watch','Fort Unblinking','the Long Garrison'],foes:['sentry','cutpurse','lamper'],
  intro:"The King ordered his soldiers to stand guard until somebody came to replace them. Nobody ever came.",
  lore:["The King's order is nailed to the door. It says that no soldier may ever close both eyes. The soldiers have written underneath that they'll take turns.","Two soldiers were playing chess here. The game is almost finished, and the chairs are still warm.","The soldiers couldn't sleep in their beds, so they took them apart and built a wall with them.","A soldier wrote a letter to his wife. It says that he'll be home before dark. He wrote it a hundred years ago."],
  lord:{mo:'guard',ti:['Captain of the Ninth Watch','the Relief That Never Came','Shieldwall of One'],hp:152,at:10,po:62,w:'greatsword',crown:'horns',tint:'#8c98b8',
   mv:[M('Drill cut',1,[1.0]),M('One, two',.7,[.8,1.4]),M('Portcullis',1.7,[2.2],{heavy:1}),M('Lock shields',0,[],{ward:20})],
   mv2:[M('One, two, and three',.65,[.8,1.4,2.3]),M('Broken drill',1.2,[1.7]),M('Portcullis',1.7,[1.7],{heavy:1}),M('Sweep the yard',.9,[1.3],{all:1})],
   talk:"Stop right there! What's the password?",end:"\"You can go home now,\" you tell him. He salutes you, and he's snoring before his hand comes down.",
   l:"He's in charge of nine hundred tired soldiers. He wants to let them all go home, but the King never gave the order."}},
 {k:'library',n:['the Drowned Stacks','the Ink Cellars','the Archive Below','the Library of Wet Pages'],foes:['inker','reader','cutpurse'],
  intro:"The King asked his scholars to find a way to stop the sun, and they found one. Then he flooded the library so that nobody could undo it.",
  lore:["Somebody has torn the same page out of every book here. It was the page that explained how to let the sun go down.","A child drew a picture of the stars. Somebody has written on it, in red ink, that stars don't exist.","The library keeps its books about dreams with the made-up stories. People stopped believing that dreams were real.","The King flooded this library so that nobody could read his secret. In this corner, the water drips upward."],
  lord:{mo:'seer',ti:['the Last Archivist','Keeper of the Torn Page','Who Knows How'],hp:172,at:11,po:52,w:'book',crown:'pages',tint:'#7fb4d8',
   mv:[M('Black line',1,[1.4],{mag:1}),M('Three citations',.5,[.9,1.3,1.7],{mag:1}),M('Redaction',1.6,[2.1],{heavy:1,mag:1}),M('Flood the page',.75,[1.2],{all:1,mag:1,chill:1})],
   mv2:[M('Errata',.5,[.7,1.4,1.7,2.3],{mag:1}),M('Long pause',1.4,[2.5],{mag:1}),M('Redaction',1.7,[1.6],{heavy:1,mag:1}),M('Flood the page',.9,[1.0,1.8],{all:1,mag:1})],
   talk:"You're here for the page that I tore out. I won't give it to you.",end:"The Archivist gives you the torn page, and then she puts her head down on her desk. It says that the sun will set if the King rests.",
   l:"She's the only person who knows how the sun was stopped. She feels so guilty about it that she can't rest."}},
 {k:'orchard',n:['the Cinder Orchard','Emberfall','the Burning Rows','Smoke-Apple Hill'],foes:['stoker','ashling','herald'],
  intro:"This land is so close to the sun that the apples burn on the trees. The farmers are still dancing at a harvest party that never ended.",
  lore:["Somebody took one bite out of every apple in this basket. They were looking for a good one.","The scarecrow is lying down in the field. The farmers put him there because they wanted somebody to get some rest.","People have danced around this tree for so long that their feet have worn a path in the ash.","A sign says that you can pick your own apples. All of the apples are burned."],
  lord:{mo:'brute',ti:['the Furnace Reaper','Who Keeps the Harvest','Old King Cinder'],hp:205,at:12,po:66,w:'greataxe',crown:'flames',tint:'#d8875a',
   mv:[M('Reap',1.1,[1.2],{burn:2}),M('Back and forth',.7,[.9,1.7]),M('Fell the row',1.7,[2.3],{heavy:1}),M('Stoke',.8,[1.4],{all:1,burn:2,mag:1})],
   mv2:[M('Wild reaping',.6,[.7,1.1,1.8],{burn:1}),M('Held breath',1.5,[2.6]),M('Fell the row',1.8,[1.6],{heavy:1}),M('Bonfire',.9,[1.0,1.9],{all:1,burn:1,mag:1})],
   talk:"I can't stop now. I still have one more row to pick.",end:"He sits down under a tree and asks if supper is ready. He's asleep before you can answer.",
   l:"Will is the King's gardener. He promised the King a harvest that would never end, and he's worked every day since."}},
 {k:'hall',n:['the Hall of the Long Dusk'],foes:['paladin','herald','sentry'],
  intro:"This is the King's palace. The sun is right outside the biggest window, where he told it to stay.",
  lore:["The King's dinner is still on the table. Nobody has eaten it in a hundred years, and the candles have burned holes in the wood.","There's a small bed next to the throne. It belonged to the King's daughter, and nobody has slept in it since she died.","This picture shows the King holding his daughter's hand at sunset. She's waving goodbye to the sun.","Somebody has scratched \"just one more minute\" into the arm of the throne. It was the King."],
  lord:{mo:'knight',ti:['the King Who Would Not Sleep'],nm:'Aurel',hp:285,at:13,po:80,w:'sunsword',crown:'sun',tint:'#ffcf70',
   mv:[M('Decree',1,[1.1]),M('Golden pair',.7,[.8,1.5]),M('Hold the sun',1.7,[2.3],{heavy:1}),M('Noon',.8,[1.3],{all:1,burn:2,mag:1})],
   mv2:[M('One more minute',1.4,[2.7]),M('Evening, evening, evening',.6,[.8,1.3,2.2]),M('Hold the sun',1.8,[1.7],{heavy:1}),M('All the light left',.9,[1.0,1.6],{all:1,burn:1,mag:1})],
   talk:"Please go away. I only need one more minute with my daughter.",end:"You sit with him for a while. Then the sun finally goes down, and it's the most beautiful night that anybody has ever seen.",
   l:"King Aurel's daughter was dying, and the doctors said that she wouldn't live past nightfall. So he stopped the sun."}}
];
// Events. ch: [label, stat or null, difficulty, win, lose]. Outcomes: t text + effects
// hp/hpAll (percent of max), gl glimmers x tier, sh shards, sip, charm, weapon, curse, bless, short, fight, lore, npc
export const EVENTS=[
 {id:'well',t:"A talking well",x:"\"Please throw something down here,\" says the well. \"It's been so quiet, and I'm bored.\"",ch:[["Tell it a story",'hrt',12,{t:"The well laughs so hard that its bucket falls out. The bucket is full of glimmers.",gl:30},{t:"\"I've heard that one before,\" says the well. It spits water at you, and it hurts.",hp:-14}],["Climb down the rope",'gra',14,{t:"The well is dry. You find a weapon wrapped in cloth at the bottom.",weapon:1},{t:"Nobody had tied the rope to anything. You fall to the bottom.",hp:-22}],["Throw in some glimmers",null,0,{t:"\"That was kind of you,\" says the well. You feel better.",gl:-8,hp:15}]]},
 {id:'bed',t:"A bed in the road",x:"Somebody has put a neatly made bed in the middle of the road. It has clean white sheets, and it looks very comfortable.",ch:[["Lie down",'vig',13,{t:"You take a short nap. You wake up feeling much better.",hp:60,bless:1},{t:"It's a trap. Hands reach up through the mattress and grab you.",hp:-18,curse:1}],["Look under it",'wit',12,{t:"You find a box where a child kept their treasures. You take what's inside.",sh:1,gl:12},{t:"Something under the bed looks back at you. You run away so fast that you drop some glimmers.",gl:-14}],["Make the bed and leave",null,0,{t:"You smooth out the blanket. It's a small thing, but it makes you feel better.",hp:8}]]},
 {id:'cards',t:"Three husks playing cards",x:"Three husks are playing cards at a table, and there's an empty chair for you. A pile of glimmers sits in the middle.",ch:[["Play fairly",'wit',13,{t:"You have a terrible hand, but theirs are even worse. You win the pile, and they clap for you.",gl:45},{t:"You lose. You try again, and you lose again.",gl:-25}],["Cheat",'gra',15,{t:"You put down four queens. The husks don't notice that you've cheated, and you win everything.",gl:70},{t:"They catch you cheating, and they're angry.",fight:'husk'}],["Grab the glimmers",'mig',14,{t:"You pick up the whole table and run away with it.",gl:50,hp:-6},{t:"The table is nailed to the ground. The husks hit you before you can get away.",hp:-20}]]},
 {id:'bridge',t:"A talking bridge",x:"\"I only let people cross if they tell me their name,\" says the bridge.",ch:[["Tell it your real name",'hrt',11,{t:"\"Thank you for telling me the truth,\" says the bridge. It gives you a blessing.",bless:1},{t:"You take too long to answer. A board drops out from under your feet.",hp:-16}],["Give it a fake name",'wit',14,{t:"The bridge believes you. It even pays you by mistake, because it thinks that you're the toll collector.",gl:34},{t:"\"The person with that name crossed yesterday,\" says the bridge. It drops you in the river.",hp:-20}],["Jump over the river",'gra',15,{t:"You make the jump, and you find a shortcut on the other side.",short:1},{t:"You almost make it, but you land on the rocks.",hp:-24}]]},
 {id:'lamplighter',t:"A boy lighting lamps",x:"A boy is standing at the bottom of a ladder. \"Could you hold this steady for me?\" he asks. \"I can't rest until every lamp is lit.\"",ch:[["Hold the ladder",'mig',11,{t:"He lights the lamp. \"Thank you! That's one more finished,\" he says, and he gives you a drink for your flask.",sip:1},{t:"The ladder slips, and you both fall. He says sorry nine times.",hp:-12}],["Give him some glimmers",null,0,{t:"He uses them to light every lamp on the road. He's so happy that he gives you a blessing and tells you a story.",gl:-20,bless:1,lore:1}],["Tell him to rest",'hrt',15,{t:"He sits down to think about it, and he falls asleep at once. He left you a present.",gl:20,charm:1},{t:"\"I'll rest after this one,\" he says. Then he moves on to the next lamp.",lore:1}]]},
 {id:'chest',t:"A strange chest",x:"A chest is sitting in the middle of nowhere. It doesn't have a lock, and you think that it just moved.",ch:[["Open it",'wit',13,{t:"You check it for teeth first. It's only a chest, and there's a weapon inside.",weapon:1,gl:15},{t:"The chest has teeth. It's a monster!",fight:'mimic'}],["Hit it first",'mig',12,{t:"The chest yelps. It spits out everything that it was holding, and then it runs away.",gl:40,sh:1},{t:"The chest is a monster, and now it's angry.",fight:'mimic'}],["Leave it alone",null,0,{t:"You hear the chest sigh as you walk away."}]]},
 {id:'shrine',t:"A shrine to the moon",x:"Nobody has seen the moon in a hundred years. Somebody still leaves a cup of milk here for it.",ch:[["Say a prayer",'hrt',12,{t:"A cool, gentle light covers your hands. You feel stronger.",hp:35,bless:1},{t:"You can't remember the words of the prayer, but you do notice something nearby.",lore:1}],["Read the carving",'wit',12,{t:"The carving is an old map of the night sky. There are upgrade shards hidden behind it.",lore:1,sh:1},{t:"The carving is a joke about a cow. You don't understand it.",}],["Drink the milk",null,0,{t:"The milk is a hundred years old, and it makes you sick. You use the cup to fill your flask.",hp:-10,sip:1}]]},
 {id:'duel',t:"A knight waiting for a duel",x:"A knight was supposed to fight a duel here a hundred years ago, but the other knight never came. \"Will you fight me instead?\" he asks.",ch:[["Fight him",'gra',14,{t:"You win. He's so happy that he finally had his duel that he gives you his sword.",weapon:2},{t:"He wins. \"That was fun!\" he says. \"Shall we do it again tomorrow?\"",hp:-24}],["Let him win",null,0,{t:"He's so happy to have won that he gives you all the glimmers in his pockets.",gl:18}],["Tell him nobody is coming",'hrt',14,{t:"He thinks about it for a long time. Then he puts down his sword and goes to sleep. He left some things for you.",sh:2,gl:15},{t:"\"You're wrong. He's only running late,\" says the knight, and he keeps on waiting.",lore:1}]]},
 {id:'fog',t:"Strange fog",x:"Thick fog covers the road. Somebody inside it is humming a lullaby that you know from when you were little.",ch:[["Follow the humming",'wit',14,{t:"The humming leads you safely past a monster, and it shows you a shortcut.",short:1},{t:"The humming leads you in circles, and a monster finds you.",fight:'any'}],["Hum along",'hrt',12,{t:"The fog enjoys your humming. It clears away, and you feel better.",hp:30},{t:"You get the tune wrong. The fog turns freezing cold.",hp:-14,curse:1}],["Run through it",'gra',12,{t:"You run out the other side, and you find some glimmers on the way.",gl:10},{t:"You can't see where you're going, and you run into a tree.",hp:-12}]]},
 {id:'anvil',t:"An empty forge",x:"The blacksmith is gone, but the anvil is still ringing as if somebody has just hit it.",ch:[["Touch the anvil with your weapon",'mig',13,{t:"The sound goes into your weapon and makes it stronger.",up:1},{t:"The sound goes into your teeth instead, and it hurts.",hp:-15}],["Search the ashes",'wit',11,{t:"You find some upgrade shards. They're still warm.",sh:2},{t:"You only find a very old bun. You eat it anyway.",hp:5}],["Listen for a while",null,0,{t:"The ringing never stops, but it's a nice sound. You feel rested.",hp:12}]]},
 {id:'mirror',t:"A door with your face on it",x:"Somebody has carved a face on this door, and it looks exactly like you.",ch:[["Knock",'hrt',13,{t:"Another you opens the door. You have a friendly chat about the road ahead, and you leave with a blessing.",bless:1,gl:12},{t:"Another you opens the door, and they're furious. They send something after you.",fight:'any'}],["Pick the lock",'gra',14,{t:"The room is full of things that you've lost over the years. You take one of them back.",charm:1},{t:"The face on the door bites you.",hp:-18}],["Walk past",null,0,{t:"You're sure that the face winked at you."}]]},
 {id:'choir',t:"A choir of frogs",x:"A group of frogs was singing, but they stopped when you arrived. The biggest frog is offering you a tiny stick, so that you can conduct.",ch:[["Conduct the choir",'hrt',12,{t:"The frogs sing beautifully. It's one of the best things that you've ever done.",hp:25,gl:15},{t:"You're a terrible conductor. The frogs make you pay a fine.",gl:-10}],["Sing with them",'vig',12,{t:"You sing a very low note, and it shakes something loose from the reeds.",sh:1,gl:12},{t:"You run out of breath and faint.",hp:-10}],["Bow and leave",null,0,{t:"The frogs like your good manners. They fill your flask for you.",sip:1}]]},
 {id:'cart',t:"A cart on its side",x:"A cart has fallen over. You can see somebody's arm sticking out from under it, and the arm is waving at you.",ch:[["Lift the cart",'mig',13,{t:"A pedlar climbs out and thanks you. He gives you a charm.",charm:1},{t:"You lift the cart, and then you drop it on him again. He makes you pay for that.",hp:-10,gl:-12}],["Steal from the cart",null,0,{t:"You take the glimmers and leave him there. You feel guilty, and the feeling follows you.",gl:45,curse:1}],["Ask who's there",'wit',13,{t:"The person is lying to you. It was a trap, and you find the glimmers that they've stolen.",gl:20},{t:"You believe their story and step closer. It was a trap!",fight:'poacher'}]]},
 {id:'scales',t:"A statue holding a scale",x:"A stone statue is holding a scale. One side has upgrade shards on it, and the other side is empty. A sign says that you have to make a fair trade.",ch:[["Pay with your health",null,0,{t:"You cut your hand and let the blood fall on the scale. The statue lets you take the shards.",hp:-28,sh:2}],["Pay with glimmers",null,0,{t:"You put your glimmers on the scale. The statue lets you take the shards.",gl:-30,sh:2}],["Cheat by pushing the scale down",'gra',16,{t:"The statue doesn't notice that it's your thumb. It gives you even more shards.",sh:3},{t:"The statue catches you cheating, and it crushes your hand.",hp:-26,curse:1}]]},
 {id:'postman',t:"A lost postman",x:"\"I've been trying to deliver this letter for a hundred years,\" says the postman. \"I can't find the address anywhere.\"",ch:[["Offer to deliver it",null,0,{t:"He's so relieved that he almost cries. The letter has a dried flower in it, and it tells you something about this land.",lore:1,hp:12}],["Read the letter",'wit',13,{t:"The letter describes the lord of this land. Now you know more about how the lord fights.",scout:1},{t:"The letter says, \"It's rude to read other people's letters.\" You drop some glimmers in surprise.",gl:-6}],["Walk with him for a while",'hrt',11,{t:"He's walked everywhere in this country. He shows you a shortcut.",short:1},{t:"Now you're both lost.",hp:-8}]]},
 {id:'tree',t:"A tree full of keys",x:"Hundreds of keys are hanging from this tree. One of them is glowing.",ch:[["Climb up to the glowing key",'gra',13,{t:"The key opens a small door in the tree. There's a weapon inside.",weapon:1},{t:"You fall out of the tree, and you hit every branch on the way down.",hp:-20}],["Shake the tree",'mig',13,{t:"Keys and glimmers fall out of the tree, and so does an owl.",gl:36},{t:"A lot of heavy keys land on your head.",hp:-15}],["Sit under the tree",null,0,{t:"The keys make a lovely sound in the wind. You feel better.",hp:15}]]},
 {id:'cat',t:"A sleeping cat",x:"A cat is asleep by the road. Nobody in this country can sleep, but this cat doesn't seem to know that.",ch:[["Watch over it",null,0,{t:"You guard the cat until it wakes up. It rubs against your legs, and you feel happy.",hp:30,bless:1}],["Find out how it does it",'wit',14,{t:"You learn that the cat falls asleep because it isn't worried about anything. You write that down.",lore:1,gl:28},{t:"The cat opens one eye and looks annoyed. You still learn something.",lore:1}],["Pet it gently",'hrt',10,{t:"The cat purrs in its sleep. You feel calm and rested.",hp:20,sip:1},{t:"The cat scratches you.",hp:-4}]]},
 {id:'pit',t:"A deep hole",x:"Somebody has left a rope hanging down into a deep hole. You can't see what's at the bottom.",ch:[["Climb down",'vig',13,{t:"You find an old room full of weapons. Most of them are broken, but one of them is still good.",weapon:1,sh:1},{t:"You slip and fall.",hp:-22}],["Pull the rope up",'mig',14,{t:"The rope is heavy. There's a treasure chest tied to the end of it.",gl:30,charm:1},{t:"The rope is heavy. There's a monster holding on to the end of it.",fight:'any'}],["Cut the rope",null,0,{t:"The rope falls into the hole. You hear somebody at the bottom say, \"Oh no.\"",gl:6}]]},
 {id:'feast',t:"A dinner for one",x:"There's a hot meal on a table by the road, with roast chicken and fresh bread. A card says that it's for anybody who's hungry.",ch:[["Eat it",'vig',12,{t:"It's real food, and it's delicious. You feel much better.",hp:70},{t:"It only looked like food. It's really ash, and it makes you sick.",hp:-12,curse:1}],["Take it with you",null,0,{t:"You pack the food for later, and you fill your flask.",sip:1}],["Say thank you first",'hrt',13,{t:"\"You're welcome,\" says somebody that you can't see. They leave you a present.",charm:1},{t:"Nobody answers. The candles go out, and you see a note on the table.",lore:1}]]}
];
export const NAMES={a:['Al','Os','Bren','Mor','Is','Ed','Cor','Wyn','Hal','Ro','Thes','Ul','Gar','Ves','Or','Perr','Lu','Sab','Hew','Cael'],b:['dwen','ric','mund','wyn','bert','a','eth','ola','ander','ine','gar','is','mark','ild','orn','ien','ura','stan'],
 who:['the Ninth Vigil','the Low Road','the Last Inn','Saint Osk','the Drowned Bell','a Patient Man','the Empty Cradle','Nobody\'s Daughter','the Rook King','Slow Water','the Second Candle','Old Evening'],
 adj:['Moth-eaten','Borrowed','Salt-worn','Grieving','Crooked','Faithful','Unlit','Hushed','Threadbare','Tarnished','Wakeful','Pale']};
