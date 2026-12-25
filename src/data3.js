// Paths: what a class can grow into. Percentages, better crafting, and more to read
import {SK,CHARMS,TRAITS,ITEMS,LANDS,ARMOUR,FORGE} from './data.js';
export const PATH_AT=8,PATH_COST=250;
// f: numbers the live game reads. sk: the skill that comes with it
export const SUB={
 paladin:{cls:'knight',n:'Paladin',sk:'smite',c:'#ffe08a',d:'Parries heal you for 6% of your health. All your healing is 30% stronger',l:'The oath was to the dawn. Nobody told you it was late.',f:{par:.06,heal:1.3}},
 bulwark:{cls:'knight',n:'Bulwark',sk:'bastion',c:'#a8c8ff',d:'Blocking costs 35% less stamina, and 40% of what you stop goes back at them',l:'A door that decided to be a person.',f:{blk:.65,refl:.4}},
 berserk:{cls:'brute',n:'Berserker',sk:'howl',c:'#ff6a4a',d:'The more hurt you are, the harder you hit: up to 45% more',l:'The trees remember you. They do not discuss it.',f:{low:.45}},
 breaker:{cls:'brute',n:'Earthbreaker',sk:'quake',c:'#e0a860',d:'Heavy blows hit 20% harder and shake balance 50% more',l:'You stopped cutting things down and started asking the ground.',f:{hv:1.2,hpo:1.5}},
 shade:{cls:'thief',n:'Shade',sk:'nightfall',c:'#a890ff',d:'After a clean dodge, your next strike is a critical hit',l:'The only one in the country who still has a shadow at night.',f:{sneak:1}},
 venomer:{cls:'thief',n:'Apothecary',sk:'blight',c:'#8fe07a',d:'Your bleeds and burns last 60% longer and bite 40% deeper',l:'The dose makes the poison. You have large spoons.',f:{dot:1.6,dotp:1.4}},
 cinder:{cls:'witch',n:'Cinder Witch',sk:'pyre',c:'#ff8a4a',d:'Burning foes take 25% more from you',l:'You only meant to light the kettle.',f:{hot:1.25}},
 mothwife:{cls:'witch',n:'Moth Mother',sk:'mothcloud',c:'#e8dcff',d:'All your healing is 35% stronger, and you heal 0.6% of your health every second',l:'They come to you because you are the last soft light.',f:{heal:1.35,regen:.006}},
 master:{cls:'duelist',n:'Blademaster',sk:'sevencuts',c:'#ffd0a0',d:'When you spend your Edge, you keep 2',l:'There is a perfect cut. You have been circling it for years.',f:{keep:2}},
 dancer:{cls:'duelist',n:'Dusk Dancer',sk:'waltz',c:'#ffa8d8',d:'Rolls cost 30% less, and a clean dodge strikes back for 70% of a strike',l:'Somebody has to keep the evening moving.',f:{roll:.7,clean:.7}},
 deadeye:{cls:'fletcher',n:'Deadeye',sk:'heartseeker',c:'#fff0a0',d:'Hits from more than 8 steps away land 25% harder',l:'You can see the moment before they notice you.',f:{far:1.25}},
 trapper:{cls:'fletcher',n:'Trapper',sk:'jaws',c:'#c8b088',d:'Your traps bite 60% harder',l:'Patience, some wire, and a very good idea of where people put their feet.',f:{trap:1.6}},
 caller:{cls:'waker',n:'Gravecaller',sk:'riseall',c:'#9fe8ff',d:'You can lead 4 husks at once, and they hit 30% harder',l:'They do not mind being woken, if it is you.',f:{pals:4,pal:1.3}},
 reaper:{cls:'waker',n:'Dusk Reaper',sk:'harvest',c:'#c0ffd0',d:'You heal for 6% of the damage you deal',l:'You are only borrowing it. You keep a list.',f:{leech:.06}}
};
export const pathsOf=c=>Object.keys(SUB).filter(k=>SUB[k].cls==c),subF=P=>SUB[P.sub]?.f||NONE;const NONE={};
Object.assign(SK,{
 smite:{n:'Dawnstrike',c:3,tg:'foe',w:1.5,p:14,burn:2,heal:[2,6,'hrt'],d:'A burning blow that heals you as it lands',a:'heavy'},
 bastion:{n:'Bastion',s:'A great ward for everyone',c:3,tg:'party',ward:[13,'vig'],d:'A great ward for you and everyone near',a:'cheer'},
 howl:{n:'Red Howl',c:3,tg:'foes',dc:[2,8],m:'mig',p:10,rage:3,d:'Hits every foe. Then you hit a third harder for a while',a:'spin'},
 quake:{n:'Earthbreaker',c:3,tg:'foes',dc:[3,6],m:'mig',p:26,d:'The ground jumps. Shakes every foe near you off their feet',a:'heavy'},
 nightfall:{n:'Nightfall',c:3,tg:'foe',w:1,hits:2,p:7,hide:1,d:'Two cuts, and then you are not there',a:'dual'},
 blight:{n:'Blight',c:2,tg:'foes',dc:[1,6],m:'gra',p:4,bleed:4,chill:1,rng:1,d:'A bottle that leaves every foe bleeding and weak',a:'throw'},
 pyre:{n:'Pyre',c:3,tg:'foes',dc:[2,8],m:'wit',p:8,burn:5,d:'A great fire that keeps burning',a:'cast'},
 mothcloud:{n:'Moth Cloud',s:'Heal, ward and cleanse everyone',c:3,tg:'party',heal:[2,6,'hrt'],ward:[6,'wit'],cleanse:1,d:'Heals, wards and cleanses everyone near',a:'raise'},
 sevencuts:{n:'Seven Cuts',c:3,tg:'foe',w:.34,hits:7,p:3,edge:2,d:'Seven cuts that add 2 Edge',a:'dual'},
 waltz:{n:'Dusk Waltz',c:2,tg:'foes',w:.85,p:6,edge:1,rip:1,d:'Hits every foe. For a few seconds your counters hit hard',a:'spin'},
 heartseeker:{n:'Heartseeker',c:3,tg:'foe',w:2,p:12,rng:1,mark:3,d:'One long shot. They take a third more damage for a while'},
 jaws:{n:'Iron Jaws',c:3,tg:'self',trap:3,s:'Three traps, set at once',d:'Set three traps at once',a:'throw'},
 riseall:{n:'Rise, All',c:3,tg:'self',pal:2,ward:[4,'wit'],s:'Two husks and a ward',d:'Two husks shuffle up at once, and you gain a ward',a:'raise'},
 harvest:{n:'Harvest',c:3,tg:'foes',w:.85,p:6,leech:.4,d:'Hits every foe and heals you for part of it',a:'spin'}
});
// ---------- what a weapon does, in numbers you can compare
const T=(k,d)=>{if(TRAITS[k])TRAITS[k].d=d};
T('bleed','Strikes leave a bleed: 25% of a strike\'s damage every second, for 2 seconds');T('burn','Strikes leave a burn: 30% of a strike\'s damage every second, for 2 seconds');T('leech','A strike heals 3% of your health. Quick weapons heal less each time');T('poise','Strikes shake balance 80% harder');T('keen','13% more critical hits');T('glim','25% more glimmers');T('ward','Set out from each fire with a ward worth 20% of your health');T('plain','6% more damage. No tricks');
T('hunt','33% more damage to foes above 66% health');T('toll','Every third strike also hits every foe near for 50%');T('drill','The last strike of a combo hits 50% harder');T('echo','Strikes have a 25% chance to land twice');T('reap','Strikes burn for 30% of their damage a second, and a kill gives back 1 Focus');T('noon','18% more critical hits, and each one heals 5% of your health');
T('pack','17% more damage for each foe close to you, up to 50%');T('stone','Shakes balance 60% harder, and blows no longer break your swing');T('answer','After a block or parry, your next strike hits 66% harder');T('ink','Strikes chill, and splash 33% of their damage on foes close by');T('feast','4% more damage for every kill since your last fire, up to 40%');T('dawn','After a clean roll, your next strike is a critical hit: 75% more damage');
// ---------- things to carry
Object.assign(ITEMS,{
 coffee:{n:'Strong Coffee',d:'Fills your stamina and gives back 2 Focus',c:{herb:1,bone:1},tg:'self'},
 salt:{n:'Ward Salt',d:'A ward worth 30% of your health',c:{bone:1,wax:1},tg:'self'},
 darts:{n:'Throwing Knives',d:'Three quick knives. They always find someone',c:{iron:2},tg:'foe'}
});
export const SMITH={iron:5,bone:2},SMITHGL=60,SWAP=3;
export const FROM={bone:'husks and gravehands',thread:'poachers, readers and thieves',iron:'watchmen and other soldiers',wax:'acolytes and bell-ringers',herb:'the glowing plants, and frogs'};
// ---------- more to read
const more=(i,l)=>LANDS[i].lore.push(...l);
more(0,['A rope swing worn smooth. The bark says: LAST GO, THEN HOME. It says it eleven times.','A milestone with the number scratched out. Under it: it was never far, we just never stopped.','An owl sits with its eyes painted open. It is a wooden owl. Someone wanted company.','A bed made up under the pines, corners folded. A card on the pillow: for whoever manages it first.','Snares, all sprung, all empty. In each one, a small apology.','Deer tracks going round and round one tree, worn knee-deep.']);
more(1,['A prayer wheel, spun so often the words have rubbed off. It still squeaks at the right places.','The abbey accounts. Candles, candles, candles, candles, owl, candles.','A novice\'s copybook. One line, four hundred times: I must not look at the sun and say please.','A bell with its tongue wrapped in wool. A note: she only wanted five minutes.','Forty beds, turned down. Forty cups of milk, turned.','A choirbook with rests pencilled into every bar.']);
more(2,['The duty roster. Every name is the same name, in different hands.','A training dummy wearing a medal. Everyone agreed it had earned one.','Arrow slits filled with knitting.','A drummer\'s last order: beat retreat. The sticks are worn to pencils.','A wall of tally marks, then a wall of little drawings of beds.','Boots by the door, laces tied together, so nobody could leave without waking the rest.']);
more(3,['An index card: SLEEP, see NIGHT. Another: NIGHT, see SLEEP.','A librarian has underlined every yawn in every novel.','A reading lamp, still warm. The chair has the shape of someone in it.','A due-date slip stamped a hundred years running. The fine is one night.','A ladder leads to a shelf marked ENDINGS. The shelf is empty and very clean.','A globe with every country painted the same gold, and one small thumbprint of blue.']);
more(4,['A jar of blossoms labelled SPRING, IN CASE.','Ladders leaning on trees that burned down years ago.','A ledger of apples: sweet, sweet, sweet, sweet, ash.','Two chairs and a table laid for tea, all of it charcoal, all of it exactly in place.','A beehive that hums one note. If you listen, it is a lullaby with the end missing.','A child\'s height marked on a doorframe. It stops growing at four feet and one inch.']);
more(5,['Love letters to the sun, signed with a crown. None of them were answered. All of them were read.','A music box. It plays until just before the last note.','The royal clock. Someone has nailed the hands together, gently, with felt under the nail.','A list of names for a baby. One is circled so many times the paper has gone through.','Curtains, a hundred years of them, layer on layer, and light coming through every one.','A page\'s diary: today the King laughed in his sleep. Then I remembered.']);
// One line for each kind of nature a weapon can have, and one for the things you made yourself
export const WLORE={bleed:'It cries in the rain, and in the dry.',burn:'Warm to hold. It was in a kitchen, once.',leech:'It has never once been full.',poise:'Heavier than it looks, and it looks heavy.',keen:'It cut the wind on the way here. The wind has not forgotten.',glim:'Somebody spent more on the handle than on their house.',ward:'It wakes a moment before you do.',plain:'It does what it was made for. That is rarer than you would think.',
 hunt:'Grown, not forged. It still sheds in autumn.',toll:'It rings a little when somebody nearby is lying.',drill:'Stamped along the spine: AGAIN.',echo:'Every scratch on it has a matching scratch.',reap:'Smells of apples, then of smoke.',noon:'Do not look straight at it.',
 pack:'It is happiest in a crowd.',stone:'Cut from the one gravestone nobody would claim.',answer:'It never starts anything.',ink:'It leaves notes in the margins of people.',feast:'Polished with a napkin after every use.',dawn:'It remembers mornings. It will describe one, if you are quiet.',grudge:'It is on your side. It just wants that on record.'};
Object.assign(ARMOUR.coat,{l:'Every square is from a different blanket.'});Object.assign(ARMOUR.mail,{l:'Each ring was somebody\'s way of staying awake.'});Object.assign(ARMOUR.waxed,{l:'It has been out in worse, and will tell you so.'});
export const MLORE={bone:'Light, dry and patient.',thread:'Unpicked from things nobody was going to wear again.',iron:'It has been a gate, a hinge and a helmet. It is not proud.',wax:'A hundred years of evening services, scraped off the floor.',herb:'It only opens in moonlight. It has been half open for a century.'};
// While you lie there
export const FELL=['The King used to say goodnight to every candle.','Lords do not hate you. They are only very tired.','Old Threepence once stole a man\'s Tuesday.','The moths know where the moon went. Nobody has asked them.','It is not true that husks feel nothing. They feel late.','A dusk lamp burns whatever you were going to dream.','The princess had a word for the colour of the sky after sunset. It is written down somewhere.','The stag was the first to notice, and the last to complain.','In the old days, people slept a third of their lives and called it wasted.','Rivals are only friends who have not finished the argument.'];
