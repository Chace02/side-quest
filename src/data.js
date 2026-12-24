// Rest a While: the world. Everything here is original to this game.
export const STATS={vig:['Vigor','How much you can take'],mig:['Might','Heavy blows, lifting, breaking'],gra:['Grace','Quick hands, critical hits, stamina'],wit:['Wits','Spells, lore, noticing things'],hrt:['Heart','Healing, courage, talking people round']};
export const CLS={
 knight:{n:'Knight',d:'Shield, patience, and an oath nobody released you from.',how:'Shield and guard',main:'mig',st:{vig:14,mig:14,gra:10,wit:8,hrt:12},sk:['bash','oath'],grow:['mig','vig','hrt'],die:[1,8],types:['Sword','Longsword','Mace']},
 brute:{n:'Woodcutter',d:'You came to clear a road. The road kept going.',how:'Big, slow, heavy hits',main:'mig',st:{vig:15,mig:16,gra:9,wit:8,hrt:10},sk:['cleave','heartwood'],grow:['mig','vig','gra'],die:[1,10],types:['Axe','Greataxe','Maul']},
 thief:{n:'Magpie',d:'If it shines, it was probably yours anyway.',how:'Quick cuts and poison',main:'gra',st:{vig:12,mig:11,gra:16,wit:12,hrt:9},sk:['twin','vanish'],grow:['gra','vig','wit'],die:[1,8],types:['Knives','Daggers','Hooks']},
 witch:{n:'Hedge witch',d:'Small spells, strong tea, very long memory.',how:'Fire, frost and healing',main:'wit',st:{vig:11,mig:8,gra:11,wit:16,hrt:14},sk:['ember','mend'],grow:['wit','hrt','vig'],die:[1,8],types:['Staff','Branch','Lantern-staff']},
 duelist:{n:'Duelist',d:'Every parry and clean dodge sharpens your Edge. Then you spend it.',how:'Defend well, then finish',mo:'knight',main:'gra',st:{vig:13,mig:12,gra:16,wit:9,hrt:10},sk:['flourish','lastword'],grow:['gra','vig','mig'],die:[2,4],types:['Greatsword','Long Blade','Claymore']},
 fletcher:{n:'Fletcher',d:'You set snares for whatever is coming, and shoot whatever is left.',how:'Traps and range',mo:'archer',main:'gra',st:{vig:12,mig:10,gra:16,wit:13,hrt:9},sk:['snare','pin'],grow:['gra','wit','vig'],die:[1,9],types:['Crossbow','Arbalest','Hunting Bow']},
 waker:{n:'Waker',d:'You were a husk once. You had one good nap. The others follow you now.',how:'Husks fight for you',mo:'seer',main:'wit',st:{vig:14,mig:9,gra:10,wit:16,hrt:13},sk:['call','sap'],grow:['wit','vig','hrt'],die:[1,7],types:['Bone Staff','Crook','Shepherd\'s Staff']}
};
// Skills. c: stamina, tg: foe|foes|ally|self|party, d: dice, m: stat that adds, p: poise damage
export const SK={
 strike:{n:'Strike',c:1,tg:'foe',w:1,p:5,d:'A clean hit with your weapon'},
 bash:{n:'Shield Bash',c:2,tg:'foe',dc:[1,8],m:'mig',p:15,d:'Light damage, badly shakes balance',a:'bash'},
 oath:{n:'Oath',s:'Ward for everyone',c:1,tg:'party',ward:[5,'hrt'],d:'Everyone gains a ward that soaks damage',a:'cast'},
 sweep:{n:'Sweeping Cut',c:2,tg:'foes',dc:[1,8],m:'mig',p:5,d:'Hits every foe',a:'spin'},
 challenge:{n:'Challenge',s:'Foes go for you. Gain a ward',c:1,tg:'self',taunt:2,ward:[5,'vig'],d:'Foes go for you. Gain a ward',a:'cheer'},
 sunder:{n:'Sunder',c:2,tg:'foe',w:1,p:8,mark:3,d:'Weapon hit. They take a third more damage for a while',a:'heavy'},
 rally:{n:'Rally',c:2,tg:'others',stam:1,heal:[1,6,'hrt'],d:'Everyone near heals a little and gains 1 Focus',a:'cheer'},
 lastlight:{n:'Last Light',c:4,tg:'foe',dc:[4,8],m:'mig',p:20,d:'Everything you have, in one swing',a:'heavy'},
 cleave:{n:'Cleave',c:2,tg:'foes',dc:[1,8],m:'mig',p:6,d:'Hits every foe',a:'spin'},
 heartwood:{n:'Heartwood',s:'Costs health, hit harder',c:1,tg:'self',rage:3,hurt:3,d:'Lose a little health. Hit a third harder for a while',a:'cheer'},
 fell:{n:'Fell',c:3,tg:'foe',dc:[3,8],m:'mig',p:14,d:'A slow, enormous chop',a:'heavy'},
 bark:{n:'Barkskin',c:1,tg:'self',ward:[8,'vig'],d:'A thick ward for yourself',a:'cast'},
 stump:{n:'Stump',c:2,tg:'foe',w:1,p:16,slow:1,d:'Weapon hit at the knees. Shakes balance hard',a:'heavy'},
 secondwind:{n:'Second Wind',c:1,tg:'self',heal:[2,6,'vig'],once:1,d:'Heal yourself. Slow to come back',a:'cheer'},
 timber:{n:'Timber',c:4,tg:'foes',dc:[3,8],m:'mig',p:14,d:'The whole tree comes down on everyone',a:'spin'},
 twin:{n:'Twin Cuts',c:2,tg:'foe',w:.75,hits:2,p:3,bleed:2,d:'Two fast cuts that leave a bleed',a:'dual'},
 vanish:{n:'Vanish',s:'Hide. Next hit is critical',c:1,tg:'self',hide:1,d:'Foes lose sight of you. Your next hit is critical',a:'dodge'},
 venom:{n:'Nightshade',c:1,tg:'foe',bleed:4,p:2,dc:[1,4],m:'gra',d:'A small nick and a lot of poison',a:'throw'},
 knives:{n:'Fan of Knives',c:2,tg:'foes',dc:[1,6],m:'gra',p:3,bleed:1,d:'Hits every foe and leaves them bleeding',a:'throw'},
 trip:{n:'Trip',c:1,tg:'foe',dc:[1,4],m:'gra',p:14,d:'Little damage, big stumble',a:'dodge'},
 pocket:{n:'Pick Pocket',c:1,tg:'foe',dc:[1,4],m:'gra',p:1,steal:1,once:1,d:'Lift some glimmers mid-fight',a:'stab'},
 thousand:{n:'Thousand Feathers',c:4,tg:'foe',w:.8,hits:5,p:3,d:'Five cuts before they blink',a:'dual'},
 ember:{n:'Ember',c:2,tg:'foe',dc:[2,6],m:'wit',p:5,burn:2,d:'Fire that keeps burning',a:'cast'},
 mend:{n:'Mend',c:2,tg:'ally',heal:[2,6,'hrt'],d:'Heal yourself or a friend',a:'raise'},
 frost:{n:'Hoarfrost',c:2,tg:'foes',dc:[1,6],m:'wit',p:7,chill:1,d:'Hits every foe and makes them hit softer',a:'cast'},
 veil:{n:'Moth Veil',s:'Bigger ward for everyone',c:2,tg:'party',ward:[6,'wit'],d:'Moths settle on everyone and soak damage',a:'raise'},
 drowse:{n:'Lullaby',c:2,tg:'foe',dc:[1,4],m:'wit',p:20,d:'The kindest spell. Shakes them to their knees',a:'raise'},
 tea:{n:'Strong Tea',s:'Heal and cleanse everyone',c:1,tg:'party',heal:[1,6,'hrt'],once:1,cleanse:1,d:'Heals everyone and clears what ails them. Slow to come back',a:'raise'},
 starfall:{n:'Starfall',c:4,tg:'foes',dc:[3,8],m:'wit',p:12,d:'You remember where the stars were. Down they come',a:'cast'},
 flourish:{n:'Flourish',c:1,tg:'foe',w:.7,p:4,edge:1,d:'A light cut that adds 1 Edge'},
 lastword:{n:'Last Word',c:2,tg:'foe',w:1.1,p:8,spend:.38,s:'Spends all your Edge',d:'Spends all Edge. Each point adds over a third more damage',a:'heavy'},
 lunge:{n:'Lunge',c:2,tg:'foe',w:1.35,p:12,edge:1,d:'A long reach that shakes balance and adds 1 Edge',a:'stab'},
 poiseup:{n:'Still Water',c:1,tg:'self',edge:2,ward:[4,'gra'],s:'2 Edge and a ward',d:'Breathe out. Gain 2 Edge and a small ward',a:'cheer'},
 riposte:{n:'Riposte',c:1,tg:'self',rip:1,s:'Your counters hit hard',d:'For a few seconds, parries and clean dodges both strike back hard',a:'cast'},
 whirl:{n:'Turning Leaf',c:2,tg:'foes',w:.75,p:6,edge:1,d:'Hits every foe and adds 1 Edge',a:'spin'},
 onecut:{n:'One Cut',c:3,tg:'foe',w:1.6,p:12,spend:.55,s:'Spends all your Edge',d:'Spends all Edge. Each point adds more than half again',a:'heavy'},
 snare:{n:'Snare',c:1,tg:'self',trap:1,s:'Bites the next attacker',d:'Set a trap. The next foe to attack you takes heavy damage and stumbles',a:'throw'},
 pin:{n:'Pinning Shot',c:2,tg:'foe',w:1,p:8,chill:1,rng:1,d:'A weapon shot that makes them hit softer'},
 volley:{n:'Volley',c:2,tg:'foes',w:.7,p:4,rng:1,d:'An arrow for every foe'},
 firesnare:{n:'Fire Snare',c:2,tg:'self',trap:2,s:'Two traps, set at once',d:'Set two traps at once',a:'throw'},
 hawk:{n:'Hawk Eye',c:1,tg:'foe',dc:[1,4],m:'gra',mark:3,p:2,rng:1,d:'A small hit. They take a third more damage for a while'},
 tarpit:{n:'Tar',c:2,tg:'foes',dc:[1,4],m:'wit',p:12,chill:1,rng:1,d:'Little damage, but every foe stumbles and hits softer'},
 longshot:{n:'Long Shot',c:4,tg:'foe',w:2.6,p:16,rng:1,d:'One arrow. You have been saving it'},
 call:{n:'Call a Husk',c:1,tg:'self',pal:1,s:'Fights beside you',d:'A husk shuffles up. It fights beside you and draws foes away',a:'raise'},
 sap:{n:'Drowsy Touch',c:1,tg:'foe',dc:[1,8],m:'wit',p:6,leech:.5,d:'They get sleepy. You get half the damage back as health'},
 crowd:{n:'Everybody Up',c:3,tg:'self',pal:2,s:'Two husks at once',d:'Two husks answer at once',a:'raise'},
 cushion:{n:'Pillow Fort',c:1,tg:'party',ward:[4,'wit'],perpal:2,s:'Ward, more for each husk',d:'A ward for everyone, bigger for each husk with you',a:'cast'},
 nudge:{n:'Go On, Then',c:1,tg:'foe',palhit:1,p:0,s:'Husks strike right now',d:'Every husk with you attacks right now',a:'cast'},
 lullall:{n:'Hush',c:2,tg:'foes',dc:[1,5],m:'wit',p:11,d:'Hits every foe and shakes their balance',a:'cast'},
 topple:{n:'Dog Pile',c:3,tg:'foes',dc:[2,8],m:'wit',p:14,burstpal:.45,s:'All foes. Uses up your husks',d:'Your husks jump on everyone. More of them, more damage. They wander off after',a:'raise'}
};
// What you can learn: one of each pair at levels 3, 7 and 12
export const LEARN={knight:[['sweep','challenge'],['sunder','rally'],['lastlight','bark']],brute:[['fell','bark'],['stump','secondwind'],['timber','challenge']],thief:[['venom','knives'],['trip','pocket'],['thousand','secondwind']],witch:[['frost','veil'],['drowse','tea'],['starfall','rally']],duelist:[['lunge','poiseup'],['riposte','whirl'],['onecut','secondwind']],fletcher:[['volley','hawk'],['firesnare','tarpit'],['longshot','secondwind']],waker:[['nudge','cushion'],['crowd','lullall'],['topple','mend']]};
export const LEARN_AT=[3,7,12];
export const TRAITS={
 bleed:{n:'Weeping',d:'Strikes leave a small bleed'},burn:{n:'Smouldering',d:'Strikes set a small burn'},leech:{n:'Thirsty',d:'Heal 1 when a strike lands'},
 poise:{n:'Leaden',d:'Strikes shake balance much harder'},keen:{n:'Keen',d:'Critical hits come far more often'},glim:{n:'Gilded',d:'A quarter more glimmers'},ward:{n:'Vigilant',d:'Set out from each fire with a ward'},plain:{n:'Honest',d:'Hits a little harder. No tricks'},
 hunt:{n:'First Blood',d:'A third more damage to foes above two thirds health',lord:1},toll:{n:'Tolling',d:'Every third strike rings out and hits every foe',lord:1},drill:{n:'Drilled',d:'The last strike of a combo hits half again as hard',lord:1},
 echo:{n:'Copied Out',d:'A strike has a one in four chance to happen twice',lord:1},reap:{n:'Reaping',d:'Strikes burn, and a kill gives back 1 Focus',lord:1},noon:{n:'High Noon',d:'Critical hits come often, and heal you',lord:1}
};
// Armour. red: share of every blow it soaks. c: what it costs to make
export const ARMOUR={
 coat:{n:'Quilted Coat',d:'Soaks 7% of every blow',red:.07,c:{thread:5,herb:1}},
 mail:{n:'Watchman\'s Mail',d:'Soaks 13% of every blow, but rolls cost more',red:.13,slow:3,c:{iron:7,thread:2}},
 waxed:{n:'Waxed Cloak',d:'Soaks 6%. Bleeds, burns and chills fade twice as fast',red:.06,c:{wax:5,thread:3}},
 hide:{n:'Staghide',d:'Soaks 10%. Your rolls cost a third less',red:.1,lord:0,l:'It still smells of wet leaves.'},
 vest:{n:'Vespers Robe',d:'Soaks 9%. You heal slowly, all the time',red:.09,lord:1,l:'There is a hymn sewn into the hem.'},
 wall:{n:'Shieldwall Plate',d:'Soaks 19% of every blow',red:.19,lord:2,l:'Stamped inside the collar: RELIEVED.'},
 inked:{n:'Inkproof Robe',d:'Soaks 8%. Now and then a blow simply runs off',red:.08,lord:3,l:'Everything runs off it, including the plot.'},
 apron:{n:'Cinder Apron',d:'Soaks 10%. Whoever hits you catches fire',red:.1,lord:4,l:'The pockets are full of apple cores.'},
 mantle:{n:'Dusk Mantle',d:'Soaks 13%, and 2 better on every roll',red:.13,lord:5,l:'The lining is the whole night sky.'}
};
// What a sleeping lord leaves behind: one dream, which can become one of three things
export const DREAMS=[
 {tr:'hunt',pre:'Antler',ar:'hide',ch:'point'},{tr:'toll',pre:'Bell-bronze',ar:'vest',ch:'hush'},{tr:'drill',pre:'Ninth Watch',ar:'wall',ch:'order'},
 {tr:'echo',pre:'Page-cut',ar:'inked',ch:'page'},{tr:'reap',pre:'Cinder',ar:'apron',ch:'apple'},{tr:'noon',pre:'Sunset',ar:'mantle',ch:'minute'}];
export const CHARMS={
 moth:{n:'Moth in Amber',d:'+6 health',l:'It was looking for a night to fly in.'},
 bell:{n:'Cracked Bell',d:'Stamina comes back a fifth faster',l:'Rings before you touch it.'},
 thread:{n:'Red Thread',d:'Parries mend you a little',l:'Tied to someone, once.'},
 coal:{n:'Warm Coal',d:'Burns you cause last longer',l:'From the first campfire. Never cooled.'},
 acorn:{n:'Iron Acorn',d:'Set out from each fire with a ward',l:'Planted twice. Nothing grew but this.'},
 tooth:{n:'Wolf Tooth',d:'Bleeds you cause are deeper',l:'The wolf slept well. It asked you to say so.'},
 spoon:{n:'Bent Spoon',d:'Sips heal more',l:'Tam swears it is silver.'},
 mask:{n:'Smiling Mask',d:'+2 on every Heart roll',l:'It smiles so you do not have to.'},
 lens:{n:'Scribe\'s Lens',d:'+2 on every Wits roll',l:'Shows the letters under the letters.'},
 glove:{n:'Quarry Glove',d:'+2 on every Might roll',l:'There was only ever the left one.'},
 feather:{n:'Rook Feather',d:'+2 on every Grace roll',l:'Lighter than it should be.'},
 coin:{n:'Ferryman\'s Coin',d:'Lose only half your glimmers when you fall',l:'He gave it back. He was not working today.'},
 candle:{n:'Stub of Candle',d:'Once between fires, survive a killing blow',l:'Goes out. Lights again. Goes out.'},
 knot:{n:'Sailor\'s Knot',d:'1 more pip of Focus',l:'Undo it and the wind comes.'},
 mirror:{n:'Black Mirror',d:'Counters hit half again as hard',l:'You blink. It does not.'},
 pillow:{n:'Goose-down Sachet',d:'Every foe you lay to rest mends you a little',l:'Smells like home, whichever home that was.'},
 point:{n:'Antler Point',d:'Hit a quarter harder while a foe is off balance',l:'Worn smooth by a hundred years of worry.',lord:1},
 hush:{n:'The Last Note',d:'Blocking a blow heals you',l:'You can only hear it when you stop.',lord:1},
 order:{n:'Relief Order',d:'You drink twice as fast',l:'It says you can go home now.',lord:1},
 page:{n:'The Torn Page',d:'Skills hit an eighth harder',l:'Let him rest. That is the whole spell.',lord:1},
 apple:{n:'Last Apple',d:'Hit a third harder below a third of your health',l:'One polite bite taken.',lord:1},
 minute:{n:'One More Minute',d:'Once between fires, a killing blow leaves you at a quarter health',l:'He would want you to have it.',lord:1}
};
// Crafting. Foes drop what they were made of; the campfire does the rest.
export const MATS={bone:['Bone','bones'],thread:['Thread','thread'],iron:['Iron scrap','iron scraps'],wax:['Candle wax','wax'],herb:['Moonherb','moonherbs']};
export const DROP={husk:'bone',gravehand:'bone',reader:'thread',poacher:'thread',cutpurse:'thread',ashling:'herb',lamper:'iron',sentry:'iron',stoker:'iron',paladin:'iron',acolyte:'wax',herald:'wax',inker:'herb',mimic:'iron'};
export const ITEMS={
 poultice:{n:'Poultice',d:'Heal over a third of your health and clear what ails you',c:{herb:2,thread:1},tg:'self'},
 firepot:{n:'Firepot',d:'Burns every foe',c:{wax:2,bone:1},tg:'foes'},
 chime:{n:'Bone Chime',d:'Badly shakes one foe\'s balance',c:{bone:2,iron:1},tg:'foe'},
 smoke:{n:'Smoke Jar',d:'Foes lose sight of you. Your next hit is critical',c:{herb:1,wax:1},tg:'self'},
 oil:{n:'Whetstone Oil',d:'Hit a third harder for a while',c:{iron:1,herb:1},tg:'self'}
};
export const FORGE={bleed:{bone:3,iron:2},burn:{wax:3,iron:2},leech:{herb:3,iron:2},poise:{iron:5},keen:{thread:3,iron:2},glim:{wax:2,thread:3},ward:{thread:2,wax:3}};
export const STITCH={thread:3,wax:2,bone:2},CARRY=2;
// Foes. hp and at are for the first land; both rise as you travel. mv: moves [name, power, beats, extra]
// beats: seconds until each blow lands, so every foe has its own rhythm.
const M=(n,p,b,x={})=>({n,p,b,...x});
export const FOES={
 husk:{n:'Husk',mo:'husk',hp:15,at:6,po:14,mv:[M('Claw',.9,[1.0]),M('Stumble and grab',1.2,[1.45]),M('Flail',.6,[.9,1.35])],l:'A person who has not slept in a hundred years. They forgot their name first, then everyone else\'s.'},
 lamper:{n:'Lampless Watchman',mo:'guard',hp:21,at:7,po:20,mv:[M('Overhead chop',1.15,[1.3]),M('Shield up',0,[],{ward:7}),M('Shove and cut',.7,[.85,1.55])],l:'He walks the same wall and lights the same lamps. There is no oil. He mimes it.'},
 poacher:{n:'Snare Poacher',mo:'stalker',hp:14,at:7,po:12,mv:[M('Quick jab',.8,[.75]),M('Hamstring',.7,[1.05],{bleed:2}),M('Double jab',.6,[.7,1.05])],l:'Set a snare for the evening and is still waiting for it to be over.'},
 acolyte:{n:'Tolling Acolyte',mo:'seer',hp:14,at:7,po:12,mv:[M('Bell-note',1,[1.5],{mag:1}),M('Soothe',0,[],{heal:7}),M('Low chime',.75,[1.2],{mag:1,all:1})],l:'Sings the evening service. It has been the evening service for a century.'},
 gravehand:{n:'Gravehand',mo:'husk',tint:'#9fb8a0',hp:22,at:7,po:18,mv:[M('Spade swing',1.1,[1.25]),M('Grave dirt',.6,[.95],{chill:1}),M('Slow spade',1.6,[2.0],{heavy:1})],l:'Digs beds. Good, deep ones. Nobody will lie down in them.'},
 sentry:{n:'Wakeful Sentry',mo:'guard',tint:'#9aa7c8',hp:25,at:8,po:24,mv:[M('Measured cut',1,[1.1]),M('Pommel, cut',.65,[.8,1.5]),M('Shield up',0,[],{ward:9}),M('Drop the gate',1.6,[1.9],{heavy:1})],l:'The Captain forbade sleeping at your post. Then he forbade posts from ending.'},
 cutpurse:{n:'Barracks Knife',mo:'stalker',tint:'#c9a0a0',hp:18,at:8,po:14,mv:[M('Three quick cuts',.45,[.7,1.0,1.3]),M('Low stab',.9,[.95],{bleed:3}),M('Feint, then cut',1.1,[1.75])],l:'Sold his dreams for a bottle, back when both could be bought.'},
 inker:{n:'Ink-drowned Clerk',mo:'seer',tint:'#86b6d6',hp:18,at:8,po:14,mv:[M('Blot',1,[1.35],{mag:1,chill:1}),M('Recite',.7,[1.1,1.9],{mag:1}),M('Footnotes',.7,[1.0],{mag:1,all:1})],l:'Copying out the last true book, so there will be two. He is on page nine.'},
 reader:{n:'Lost Reader',mo:'husk',tint:'#8fb0d8',hp:22,at:8,po:16,mv:[M('Swinging tome',1.1,[1.2]),M('Paper cuts',.4,[.7,.95,1.2],{bleed:1}),M('Slam shut',1.5,[1.85],{heavy:1})],l:'Kept reading to stay awake. Ran out of books. Started again.'},
 stoker:{n:'Cinder Stoker',mo:'guard',tint:'#e08a5a',hp:29,at:9,po:24,mv:[M('Hot shovel',1,[1.15],{burn:2}),M('Shovel, shovel',.7,[.9,1.4]),M('Open the grate',.9,[1.7],{all:1,burn:1,mag:1})],l:'Keeps the Orchard\'s fires. Someone told him morning would come if it was warm enough.'},
 ashling:{n:'Ash Dancer',mo:'stalker',tint:'#e8a070',hp:20,at:9,po:14,mv:[M('Whirl',.5,[.7,1.1,1.5]),M('Spark kick',1,[.85],{burn:2}),M('Held step',1.3,[2.1])],l:'The harvest dance never ended, so neither did she.'},
 herald:{n:'Sunlit Herald',mo:'seer',tint:'#ffd890',hp:23,at:9,po:18,mv:[M('Proclaim',1,[1.3],{mag:1,burn:1}),M('Bow',0,[],{heal:11}),M('Glare',.8,[1.0,1.6],{mag:1})],l:'Announces the King every hour. Counts the hours by announcing the King.'},
 paladin:{n:'Daybound Knight',mo:'knight',tint:'#e8c67a',hp:32,at:10,po:28,mv:[M('Royal cut',1,[1.0]),M('Cut, turn, cut',.65,[.8,1.3,2.0]),M('Hold the light',0,[],{ward:12}),M('Verdict',1.6,[2.1],{heavy:1})],l:'Swore to serve until nightfall. Reconsidered. Too late.'},
 mimic:{n:'Hungry Chest',mo:'mimic',hp:30,at:9,po:22,mv:[M('Snap',1.2,[.8]),M('Chew',.5,[.8,1.15,1.5]),M('Lick its hinges',0,[],{heal:6})],l:'It only ever wanted to be opened by someone nice.'}
};
// The six lands, in order. Once a lord sleeps, the road behind you closes.
export const LANDS=[
 {k:'wood',n:['the Hollow Wood','the Rook Wood','the Lantern Wood','Thistlewood'],foes:['husk','poacher','lamper'],
  intro:'The first trees past the last inn. The leaves are all still falling. They have been falling for a hundred years.',
  lore:['Someone has carved a tally into a stump. It stops at thirty thousand evenings.','A signpost: NIGHT, 4 MILES. The arrow points straight up.','A cradle hangs in the branches, still rocking. There is no wind.','The innkeeper gave you a room key, laughed, and then wept.'],
  lord:{mo:'knight',ti:['the Unrested Stag','Warden of Antlers','Who Hunts the Evening'],hp:98,at:8,po:46,w:'spear',crown:'antlers',tint:'#8f7f74',
   mv:[M('Spear thrust',1,[1.15]),M('Thrust, thrust',.7,[.9,1.6]),M('Antler charge',1.6,[2.0],{heavy:1}),M('Call the hunt',.8,[1.4],{all:1})],
   mv2:[M('Reaching thrust',1.1,[1.7]),M('Three-point goring',.6,[.8,1.2,2.0]),M('Antler charge',1.7,[1.8],{heavy:1}),M('Stampede',.9,[1.0,1.7],{all:1})],
   talk:'You are out late. Everyone is out late.',end:'He folds down like a fawn in long grass. Above the trees, for the first time in a century, one star.',
   l:'The King\'s huntsman. He was told to bring back the setting sun, and he has never once given up on a hunt.'}},
 {k:'abbey',n:['Saint Osk\'s Rest','the Tolling Yard','the Abbey of Low Bells','Candlemere'],foes:['gravehand','acolyte','husk'],
  intro:'Rows and rows of made beds with headstones. The bells here ring for evening prayer. They have not stopped.',
  lore:['HERE LIES NOBODY YET, says the stone. The next one says the same.','The nuns wrote down every dream they could remember, so the dreams would not be lost. The book is very thin near the end.','A wreath with your name on it. The flowers are fresh. You decide not to ask.','Under the altar, forty pairs of slippers, waiting.'],
  lord:{mo:'witch',ti:['the Tolling Abbess','Mother of Low Bells','Who Sings the Hour'],hp:122,at:9,po:44,w:'staff',crown:'halo',tint:'#c9c2e0',
   mv:[M('Great bell',1,[1.5],{mag:1}),M('Handbells',.5,[.8,1.2,1.6],{mag:1}),M('Evensong',.7,[1.3],{all:1,mag:1,chill:1}),M('Benediction',0,[],{ward:16})],
   mv2:[M('Cracked bell',1.2,[1.9],{mag:1}),M('Peal',.5,[.7,1.0,1.7,2.0],{mag:1}),M('Toll for the dead',1.6,[2.3],{heavy:1,mag:1}),M('Evensong',.8,[1.0],{all:1,mag:1,chill:1})],
   talk:'Hush now. The service is not over.',end:'The bells run down, one by one, until you can hear the grass. She is asleep before the last of them.',
   l:'She prayed for the King\'s wish to be granted. She has been trying to take it back ever since.'}},
 {k:'keep',n:['Vigil Keep','the Barracks of the Ninth Watch','Fort Unblinking','the Long Garrison'],foes:['sentry','cutpurse','lamper'],
  intro:'The King\'s soldiers were ordered to stand watch until relieved. Nobody was left who could relieve them.',
  lore:['Orders, nailed to the door: NO MAN SHALL CLOSE BOTH EYES. Below, in pencil: we take turns.','A chessboard, one move from the end. Both chairs are warm.','The bunks have been taken apart and built into a wall.','A letter: "Dearest, I will be home by dark." It is dated a century ago.'],
  lord:{mo:'guard',ti:['Captain of the Ninth Watch','the Relief That Never Came','Shieldwall of One'],hp:152,at:10,po:62,w:'greatsword',crown:'horns',tint:'#8c98b8',
   mv:[M('Drill cut',1,[1.0]),M('One, two',.7,[.8,1.4]),M('Portcullis',1.7,[2.2],{heavy:1}),M('Lock shields',0,[],{ward:20})],
   mv2:[M('One, two, and three',.65,[.8,1.4,2.3]),M('Broken drill',1.2,[1.7]),M('Portcullis',1.7,[1.7],{heavy:1}),M('Sweep the yard',.9,[1.3],{all:1})],
   talk:'Password. No? Nobody ever knows the password.',end:'"Relieved," you tell him. He salutes, badly, and is snoring before his hand comes down.',
   l:'He would have let them all sleep. He only needed someone to say the word first.'}},
 {k:'library',n:['the Drowned Stacks','the Ink Cellars','the Archive Below','the Library of Wet Pages'],foes:['inker','reader','cutpurse'],
  intro:'The King sent his scholars to find how to hold the sun. They found it. Then they flooded the shelves so nobody could ever undo it.',
  lore:['Every book is open to the same page, and the page has been torn out.','A child\'s drawing of the night sky. Someone has added, in red: INACCURATE.','The catalogue lists "Dreams, assorted" under Fiction.','Water drips upward here, very slowly, as if it is not sure.'],
  lord:{mo:'seer',ti:['the Last Archivist','Keeper of the Torn Page','Who Knows How'],hp:172,at:11,po:52,w:'book',crown:'pages',tint:'#7fb4d8',
   mv:[M('Black line',1,[1.4],{mag:1}),M('Three citations',.5,[.9,1.3,1.7],{mag:1}),M('Redaction',1.6,[2.1],{heavy:1,mag:1}),M('Flood the page',.75,[1.2],{all:1,mag:1,chill:1})],
   mv2:[M('Errata',.5,[.7,1.4,1.7,2.3],{mag:1}),M('Long pause',1.4,[2.5],{mag:1}),M('Redaction',1.7,[1.6],{heavy:1,mag:1}),M('Flood the page',.9,[1.0,1.8],{all:1,mag:1})],
   talk:'I wrote it down. I tore it out. I remember it anyway.',end:'He hands you the torn page. It says: let him rest. That is the whole spell.',
   l:'The only one alive who knows how the sun was stopped. Knowing it has kept him up.'}},
 {k:'orchard',n:['the Cinder Orchard','Emberfall','the Burning Rows','Smoke-Apple Hill'],foes:['stoker','ashling','herald'],
  intro:'So close to the stuck sun that the apples bake on the branch. The harvest dance is still going. You can hear the feet.',
  lore:['A basket of apples, each with one polite bite taken.','The scarecrow has lain down. It is the only one here who has.','Handprints in the ash, going round and round a dead tree.','A sign: PICK YOUR OWN. Something has been.'],
  lord:{mo:'brute',ti:['the Furnace Reaper','Who Keeps the Harvest','Old King Cinder'],hp:205,at:12,po:66,w:'greataxe',crown:'flames',tint:'#d8875a',
   mv:[M('Reap',1.1,[1.2],{burn:2}),M('Back and forth',.7,[.9,1.7]),M('Fell the row',1.7,[2.3],{heavy:1}),M('Stoke',.8,[1.4],{all:1,burn:2,mag:1})],
   mv2:[M('Wild reaping',.6,[.7,1.1,1.8],{burn:1}),M('Held breath',1.5,[2.6]),M('Fell the row',1.8,[1.6],{heavy:1}),M('Bonfire',.9,[1.0,1.9],{all:1,burn:1,mag:1})],
   talk:'One more row. Then supper. One more row.',end:'He sits down against a tree, asks if supper is ready, and does not hear the answer.',
   l:'The King\'s gardener. He was promised the harvest would never end, and thought it was a kindness.'}},
 {k:'hall',n:['the Hall of the Long Dusk'],foes:['paladin','herald','sentry'],
  intro:'The last hall in the world. The sun sits in the great window, enormous and tired, exactly where he asked it to stay.',
  lore:['The feast is still laid. The candles have burned down to the table, and then on into the table.','A small bed beside the throne. Child-sized. Never slept in since.','The tapestry shows a king holding a girl\'s hand at sunset. She is waving goodbye.','On the throne\'s arm, scratched with a fingernail: one more minute.'],
  lord:{mo:'knight',ti:['the King Who Would Not Sleep'],nm:'Aurel',hp:285,at:13,po:80,w:'sunsword',crown:'sun',tint:'#ffcf70',
   mv:[M('Decree',1,[1.1]),M('Golden pair',.7,[.8,1.5]),M('Hold the sun',1.7,[2.3],{heavy:1}),M('Noon',.8,[1.3],{all:1,burn:2,mag:1})],
   mv2:[M('One more minute',1.4,[2.7]),M('Evening, evening, evening',.6,[.8,1.3,2.2]),M('Hold the sun',1.8,[1.7],{heavy:1}),M('All the light left',.9,[1.0,1.6],{all:1,burn:1,mag:1})],
   talk:'Please. One more minute. She has only just closed her eyes.',end:'You sit with him a while. Then the sun goes down, the way it should have, and it is the most beautiful night anyone has ever seen.',
   l:'His daughter was dying, and the physicians said: by nightfall. So he forbade the night.'}}
];
// Events. ch: [label, stat or null, difficulty, win, lose]. Outcomes: t text + effects
// hp/hpAll (percent of max), gl glimmers x tier, sh shards, sip, charm, weapon, curse, bless, short, fight, lore, npc
export const EVENTS=[
 {id:'well',t:'A well with a voice in it',x:'"Throw me something," says the well. "Anything. It\'s been so quiet."',ch:[['Tell it a story','hrt',12,{t:'It laughs until the bucket shakes loose, full of light.',gl:30},{t:'"Heard it," says the well, and spits.',hp:-14}],['Climb down','gra',14,{t:'At the bottom: dry stone, and a wrapped weapon.',weapon:1},{t:'The rope was never tied to anything.',hp:-22}],['Drop a coin and go',null,0,{t:'"Kind," says the well. You feel lighter.',gl:-8,hp:15}]]},
 {id:'bed',t:'A perfectly made bed',x:'It stands in the middle of the road. White sheets, one pillow. The corner is folded down.',ch:[['Lie down','vig',13,{t:'You sleep. Actually sleep. You wake with grass in your hair.',hp:60,bless:1},{t:'Hands come up through the mattress.',hp:-18,curse:1}],['Look under it','wit',12,{t:'A child\'s treasure box, and an apology for hiding it.',sh:1,gl:12},{t:'Something looks back. You leave quickly, minus a boot.',gl:-14}],['Straighten the blanket and go',null,0,{t:'It seemed polite.',hp:8}]]},
 {id:'cards',t:'Three husks playing cards',x:'They do not look up. A fourth chair is pulled out. The pot is a heap of glimmers.',ch:[['Play fair','wit',13,{t:'You win with a pair of nothing. They applaud, slowly.',gl:45},{t:'You lose. Then you lose again, somehow, without playing.',gl:-25}],['Cheat','gra',15,{t:'Four queens. There are only three in the deck. Nobody can count any more.',gl:70},{t:'They can count.',fight:'husk'}],['Take the pot','mig',14,{t:'You lift the whole table and walk off with it.',gl:50,hp:-6},{t:'It is nailed down. So, suddenly, are you.',hp:-20}]]},
 {id:'bridge',t:'A bridge that wants a name',x:'"Say who you are," says the bridge, "or say who you were."',ch:[['Give your true name','hrt',11,{t:'"Good," says the bridge. "Keep it." It feels heavier now, like something worth carrying.',bless:1},{t:'You hesitate. The middle plank does not.',hp:-16}],['Give a false one','wit',14,{t:'It lets you pass, and pays the toll to you by mistake.',gl:34},{t:'"He crossed yesterday," says the bridge, and folds.',hp:-20}],['Jump the gap','gra',15,{t:'You land in tomorrow\'s footprints. A shorter way.',short:1},{t:'You very nearly make it.',hp:-24}]]},
 {id:'lamplighter',t:'A boy lighting lamps',x:'He has a ladder, a pole and no fuel. "Could you hold it steady? I\'m nearly done. I\'m always nearly done."',ch:[['Hold the ladder','mig',11,{t:'The lamp catches. It cannot, but it does. "That\'s one," he says.',sip:1},{t:'You both go down in a heap. He says sorry nine times.',hp:-12}],['Give him some of your light',null,0,{t:'He cups it like water. Behind you, the whole road lights up.',gl:-20,bless:1,lore:1}],['Tell him to rest','hrt',15,{t:'He thinks about it. He sits. He is asleep before the ladder falls.',gl:20,charm:1},{t:'"After this one," he says. And then the next.',lore:1}]]},
 {id:'chest',t:'A chest, just sitting there',x:'No lock. No dust. It is, if anything, slightly too pleased to see you.',ch:[['Open it','wit',13,{t:'You check the hinges for teeth first. It is only a chest.',weapon:1,gl:15},{t:'The hinges have teeth.',fight:'mimic'}],['Hit it first','mig',12,{t:'It yelps, coughs up everything, and scuttles off.',gl:40,sh:1},{t:'Now it is angry.',fight:'mimic'}],['Leave it',null,0,{t:'It sighs as you go.'}]]},
 {id:'shrine',t:'A shrine to the moon',x:'Nobody under a hundred has ever seen one. Somebody still leaves milk.',ch:[['Pray','hrt',12,{t:'Cool light, only on your hands. It stays.',hp:35,bless:1},{t:'You have forgotten the words. So has the shrine.',lore:1}],['Read the carving','wit',12,{t:'It is a map of the sky, and a warning, and a recipe.',lore:1,sh:1},{t:'It is a joke about a cow. You do not get it.',}],['Drink the milk',null,0,{t:'It is, unfortunately, a hundred years old.',hp:-10,sip:1}]]},
 {id:'duel',t:'A knight waiting for a duel',x:'He has been standing here since the day his opponent overslept. "You\'ll do," he says, delighted.',ch:[['Accept','gra',14,{t:'First blood is yours. He weeps with joy and gives you his blade.',weapon:2},{t:'First blood is his. "Same time tomorrow?"',hp:-24}],['Forfeit',null,0,{t:'He is so happy to have finally won that he empties his pockets.',gl:18}],['Tell him his rival is not coming','hrt',14,{t:'He nods for a long time. Then he puts down the sword, and lies down next to it.',sh:2,gl:15},{t:'"He\'s only late," says the knight.',lore:1}]]},
 {id:'fog',t:'Fog that remembers you',x:'It comes up to your knees. Inside it, someone is humming a song your mother knew.',ch:[['Follow the humming','wit',14,{t:'It leads you around something large, and out the far side.',short:1},{t:'It leads you in circles. Something large follows.',fight:'any'}],['Hum along','hrt',12,{t:'The fog lifts, embarrassed.',hp:30},{t:'You get the tune wrong. The fog gets cold.',hp:-14,curse:1}],['Run','gra',12,{t:'You burst out into the light, only slightly damp.',gl:10},{t:'You run into a tree. The tree apologises.',hp:-12}]]},
 {id:'anvil',t:'An anvil, still ringing',x:'The smith is gone. The last blow is still in the air, going on and on.',ch:[['Catch the ring in your weapon','mig',13,{t:'The note goes into the metal and stays there.',up:1},{t:'It goes into your teeth instead.',hp:-15}],['Search the ashes','wit',11,{t:'Shards, still warm.',sh:2},{t:'Just ashes. And one very old bun.',hp:5}],['Wait for it to stop',null,0,{t:'It does not stop. But it is a nice note.',hp:12}]]},
 {id:'mirror',t:'A door with your face on it',x:'It is a good likeness. It looks more rested than you.',ch:[['Knock','hrt',13,{t:'You answer. You swap a few notes on the road ahead.',bless:1,gl:12},{t:'You answer, and you are furious.',fight:'any'}],['Pick the lock','gra',14,{t:'Inside: everything you have ever misplaced.',charm:1},{t:'The face bites.',hp:-18}],['Walk past',null,0,{t:'It winks at your back. You can feel it.'}]]},
 {id:'choir',t:'A choir of frogs',x:'They stop when you arrive. The conductor, who is the largest frog, offers you a very small baton.',ch:[['Conduct','hrt',12,{t:'It is the finest thing you have ever done, and there were only frogs there.',hp:25,gl:15},{t:'The frogs are professionals. This is agony for them.',gl:-10}],['Sing bass','vig',12,{t:'You hold the low note until the reeds shake something loose.',sh:1,gl:12},{t:'You faint, briefly, in key.',hp:-10}],['Bow and leave',null,0,{t:'They respect that.',sip:1}]]},
 {id:'cart',t:'An overturned cart',x:'One wheel is still turning. Under it, an arm waves in a friendly way.',ch:[['Lift the cart','mig',13,{t:'A pedlar crawls out, dusts off, and insists you take something.',charm:1},{t:'You lift it, and drop it, and then have a longer talk.',hp:-10,gl:-12}],['Rob it',null,0,{t:'Easy. The arm stops waving.',gl:45,curse:1}],['Ask it questions first','wit',13,{t:'The arm is lying. You step around the pit it dug.',gl:20},{t:'The arm is convincing.',fight:'poacher'}]]},
 {id:'scales',t:'A stone figure with scales',x:'One pan is empty. The other holds a glowing stone. An inscription: FAIR IS FAIR.',ch:[['Put in blood',null,0,{t:'The pan drops. The stone is yours.',hp:-28,sh:2}],['Put in glimmers',null,0,{t:'The pan drops. The stone is yours.',gl:-30,sh:2}],['Put in your thumb and push','gra',16,{t:'FAIR IS, the figure admits, a matter of opinion.',sh:3},{t:'It closes its hand.',hp:-26,curse:1}]]},
 {id:'postman',t:'A postman, lost',x:'"Letter for the person after you," he says. "But there\'s nobody after you. There\'s never anybody after."',ch:[['Offer to deliver it',null,0,{t:'He nearly cries. Inside is a pressed flower, and directions.',lore:1,hp:12}],['Read it over his shoulder','wit',13,{t:'It describes the lord ahead in surprising detail.',scout:1},{t:'It says: stop reading this.',gl:-6}],['Walk with him a while','hrt',11,{t:'He knows every shortcut in the world. He has had time.',short:1},{t:'You are both lost now.',hp:-8}]]},
 {id:'tree',t:'A tree full of keys',x:'Hundreds of them, chiming. One is warm.',ch:[['Climb for the warm one','gra',13,{t:'It opens a door in the trunk. Of course it does.',weapon:1},{t:'You fall past every single branch.',hp:-20}],['Shake the tree','mig',13,{t:'Keys, coins and one confused owl.',gl:36},{t:'Keys are heavier than they look.',hp:-15}],['Listen to them',null,0,{t:'Each one hums the room it came from. You feel at home in all of them.',hp:15}]]},
 {id:'cat',t:'A cat, asleep',x:'Asleep. Really asleep. It is the first sleeping thing you have seen in this country.',ch:[['Watch over it',null,0,{t:'An hour passes, or whatever they have here instead. It wakes, stretches, and decides you belong to it.',hp:30,bless:1}],['Learn how it does it','wit',14,{t:'It is a matter of not trying. You write that down.',lore:1,gl:28},{t:'It opens one eye. You are being unbearable.',lore:1}],['Stroke it','hrt',10,{t:'It purrs in its sleep. Somewhere far off, a bell stops.',hp:20,sip:1},{t:'It is a cat.',hp:-4}]]},
 {id:'pit',t:'A pit with a rope',x:'The rope is good. That is what worries you.',ch:[['Go down','vig',13,{t:'A buried armoury, picked over, but not by anyone with your eye.',weapon:1,sh:1},{t:'The rope was good. The ledge was not.',hp:-22}],['Pull the rope up','mig',14,{t:'Heavy. There is a chest on the end of it.',gl:30,charm:1},{t:'There is something else on the end of it.',fight:'any'}],['Cut it',null,0,{t:'A disappointed voice says "Oh."',gl:6}]]},
 {id:'feast',t:'A table for one',x:'Roast, bread, steam still rising. A card: FOR WHOEVER IS LEFT.',ch:[['Eat','vig',12,{t:'It is exactly what it looks like, and you had forgotten that could happen.',hp:70},{t:'It is mostly ash, and it was somebody\'s.',hp:-12,curse:1}],['Pack it for the road',null,0,{t:'Sensible.',sip:1}],['Say grace','hrt',13,{t:'Somebody says amen. A chair scrapes back. They have left you something.',charm:1},{t:'The candles go out one at a time.',lore:1}]]}
];
export const NAMES={a:['Al','Os','Bren','Mor','Is','Ed','Cor','Wyn','Hal','Ro','Thes','Ul','Gar','Ves','Or','Perr','Lu','Sab','Hew','Cael'],b:['dwen','ric','mund','wyn','bert','a','eth','ola','ander','ine','gar','is','mark','ild','orn','ien','ura','stan'],
 who:['the Ninth Vigil','the Low Road','the Last Inn','Saint Osk','the Drowned Bell','a Patient Man','the Empty Cradle','Nobody\'s Daughter','the Rook King','Slow Water','the Second Candle','Old Evening'],
 adj:['Moth-eaten','Borrowed','Salt-worn','Grieving','Crooked','Faithful','Unlit','Hushed','Threadbare','Tarnished','Wakeful','Pale']};
