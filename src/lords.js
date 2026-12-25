// More for the lords to do: ways to close the distance, blows that wait, and an answer for wherever you stand. And the grounds they fight on
import {LANDS,FOES} from './data.js';
const M=(n,p,b,x={})=>({n,p,b,...x});
// fr: used when you hang back. bk: used when you are behind it
const MORE=[
 [[M('Thrown spear',.85,[1.2],{sig:'arrow',fr:1}),M('Stag leap',1.15,[1.3],{sig:'leap',fr:1}),M('Waiting thrust',1.2,[2.3]),M('Hind kick',.95,[.75],{bk:1,all:1})],
  [M('Two thrown spears',.65,[1,1.6],{sig:'arrow',fr:1}),M('Stag leap',1.2,[1.15],{sig:'leap',fr:1}),M('Thrust, and wait, and thrust',.75,[.9,2.3,2.75]),M('Rush of antlers',1.15,[1.05],{sig:'charge',fr:1}),M('Hind kick',1,[.7],{bk:1,all:1})]],
 [[M('Bell on a rope',1.1,[1.25]),M('In procession',1,[1.1],{sig:'blink',fr:1}),M('A long breath',1.05,[2.4],{mag:1}),M('Turn and toll',.85,[.8],{bk:1,all:1,mag:1})],
  [M('In procession',1.05,[.95],{sig:'blink',fr:1}),M('Falling bells',.75,[.9,1.5,2.1],{sig:'lob',mag:1,fr:1}),M('Swing, swing, and hold',.7,[.9,1.4,2.8]),M('Turn and toll',.9,[.7],{bk:1,all:1,mag:1})]],
 [[M('Forward march',1.2,[1.3],{sig:'charge',fr:1}),M('Wait for it',1.35,[2.5]),M('Thrown pike',.9,[1.25],{sig:'arrow',fr:1}),M('About turn',1,[.75],{bk:1,all:1})],
  [M('Forward march',1.25,[1.05],{sig:'charge',fr:1}),M('One, two, wait, three',.7,[.8,1.3,2.7]),M('Break the floor',.85,[1.2],{sig:'spikes',fr:1}),M('About turn',1.05,[.7],{bk:1,all:1})]],
 [[M('Turn the page',1,[1.1],{sig:'blink',fr:1}),M('Marginal notes',.75,[1,1.6],{sig:'beams',mag:1,fr:1}),M('Spine of the book',1.15,[1.3]),M('Shut the covers',.95,[.75],{bk:1,all:1,mag:1})],
  [M('Turn the page',1.05,[.9],{sig:'blink',fr:1}),M('Loose leaves',.6,[.9,1.3,2.2],{sig:'seek',mag:1,fr:1}),M('Read aloud, slowly',1.3,[2.7],{mag:1}),M('Shut the covers',1,[.7],{bk:1,all:1,mag:1})]],
 [[M('Over the hedge',1.2,[1.3],{sig:'leap',fr:1}),M('Slow scythe',1.35,[2.4],{burn:1}),M('Thrown coals',.85,[1.15],{sig:'lob',mag:1,burn:2,fr:1}),M('Backswing',1,[.75],{bk:1,all:1})],
  [M('Over the hedge',1.25,[1.05],{sig:'leap',burn:1,fr:1}),M('Reap, reap, rest, reap',.65,[.7,1.15,2.5,2.95],{burn:1}),M('Down the row',1.2,[1.1],{sig:'charge',fr:1}),M('Backswing',1.05,[.7],{bk:1,all:1,burn:1})]],
 [[M('Cross the hall',1.2,[1.15],{sig:'charge',fr:1}),M('One more',1.35,[2.5]),M('Sunlit cut',.7,[1.2],{sig:'fan',mag:1,fr:1}),M('Behind the throne',1,[.75],{bk:1,all:1})],
  [M('Cross the hall',1.25,[.95],{sig:'charge',fr:1}),M('Stay, stay, stay with me',.65,[.75,1.5,2.7,3.05]),M('Long light',.75,[.9,1.5,2.1],{sig:'beams',mag:1,fr:1}),M('Leap at the window',1.2,[1.1],{sig:'leap',fr:1}),M('Behind the throne',1.05,[.65],{bk:1,all:1})]]];
LANDS.forEach((l,i)=>{l.lord.mv.push(...MORE[i][0]);l.lord.mv2.push(...MORE[i][1])});
// The hidden ones learned a thing or two as well
for(const[k,...m]of[['oldelm',M('Uproot and fall',1.15,[1.4],{sig:'leap',fr:1}),M('Creak',1.2,[2.3])],['mourner',M('One more step',0.78,[.9],{sig:'blink',fr:1}),M('Held note',.9,[2.2],{all:1,mag:1})],['siege',M('Turn and charge',1.2,[1.05],{sig:'charge',fr:1}),M('Paw, and wait',1.2,[2.2])],['overdue',M('Return to sender',1.15,[1.1],{sig:'leap',chill:1,fr:1}),M('Long gulp',1.2,[2.2])],['bough',M('Uproot and fall',1.15,[1.35],{sig:'leap',burn:1,fr:1}),M('Creak',1.2,[2.3],{burn:1})],['royalh',M('Fetch, again',1.1,[.95],{sig:'pounce',fr:1}),M('Sit. Stay',1.2,[2.2])],
 ['champion',M('Lunge',1.1,[1.05],{sig:'pounce',fr:1}),M('Salute, and wait',1.25,[2.4]),M('One, two, wait, four',.65,[.8,1.3,2.5]),M('Turn about',.9,[.75],{bk:1,all:1})],['winter',M('Slow bite',1.15,[2.1])],['nobody',M('Hold the pose',1.2,[2.4]),M('Down on you',1.25,[1.15],{sig:'leap',fr:1})],['ninth',M('Count to nine',1.35,[2.6]),M('Fall in',1.1,[1.05],{sig:'pounce',fr:1})],['blot',M('Creep',1.1,[2.2],{chill:1})],['supper',M('Not yet',1.25,[2.2])],['lastlight',M('Flicker',1.05,[2.1]),M('Dive, dive',.9,[.95],{sig:'pounce',fr:1})],
 ['mother',M('Swallow',1.2,[2.2]),M('Come here',.85,[.95],{sig:'tongue',fr:1})],['cantor',M('Held breath',1.05,[2.2],{chill:1})],['gaoler',M('Find the key',1.3,[2.5]),M('Open up',1.15,[1.25],{sig:'charge',fr:1})],['index',M('Turn the card',1,[1],{sig:'blink',fr:1})],['kilnborn',M('Let it bake',1.2,[2.4],{burn:2})],['understudy',M('Wrong cue',1.25,[2.5]),M('Upstage',1.1,[1],{sig:'pounce',fr:1})]])FOES[k].mv.push(...m);
