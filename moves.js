/* Beatmark's own exercise animations: a jointed figure posed by inverse kinematics.
   MOVES[name] = {v:'s'|'f' side or front view, d:seconds per loop, m:muscles, p:[poses], x:[props], c:1 if it runs in a circle}
   Side pose: h hip, t torso lean in degrees (0 upright, 90 face down, -90 on the back), H/H2 hands, F/F2 ankles, a/a2 foot angle,
   r hand is relative to the shoulder, e elbow side, k knee side, n head tilt. Front pose: y hip height, H/F measured out from the middle. */
{
const T=44,TH=37,SH=37,UA=26,FA=24,W='#fff',FAR='#86a8e6',Y='#ffd52e',G='#a9c0ec',RED='#ff5a5f';
const bench=['r',38,128,88,7],legsB=[['l',[52,135],[52,176],5],['l',[112,135],[112,176],5]];
const bar=['bar','H'],db=['db','H'];
const lie={h:[112,117],t:-90,F:[150,172]},st={F:[100,172]};
const run=[{F:[128,166],F2:[72,150],a:-14,a2:62,H:[88,94],H2:[126,76]},{F:[98,172],F2:[80,140],a:0,a2:80,H:[100,98],H2:[112,92]},{F:[72,150],F2:[128,166],a:62,a2:-14,H:[126,76],H2:[88,94]},{F:[80,140],F2:[98,172],a:80,a2:0,H:[112,92],H2:[100,98]}].map((q,i)=>({h:[98,i%2?101:97],t:9,...q}));
const walk=[{F:[118,171],F2:[80,168],a:-12,a2:34,H:[88,102],H2:[116,98]},{F:[100,172],F2:[92,162],a:0,a2:30,H:[100,105],H2:[104,104]},{F:[80,168],F2:[118,171],a:34,a2:-12,H:[116,98],H2:[88,102]},{F:[92,162],F2:[100,172],a:30,a2:0,H:[104,104],H2:[100,105]}].map((q,i)=>({h:[100,i%2?99:102],t:3,...q}));
const mill=[['r',40,177,124,7],['l',[158,178],[166,84],5],['l',[166,84],[150,80],5]];
const circ=(cx,cy,r,f)=>[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return f([cx+r*Math.cos(a),cy+r*Math.sin(a)],[cx-r*Math.cos(a),cy-r*Math.sin(a)],a)});
const hang={y:112,F:[7,182]},rail=[['l',[40,14],[160,14],6]];
const bike=q=>circ(94,150,14,(a,b,w)=>({h:[70,94],t:26,F:[a[0]-5,a[1]-4],F2:[b[0]-5,b[1]-4],n:-14,...q(w)}));
const bikeX=[['l',[68,106],[78,176],6],['l',[58,105],[80,105],7],['l',[40,176],[166,176],6],['l',[72,150],[134,150],5],['l',[134,150],[128,92],6],['l',[94,150],['A',5,4],4]];
self.MOVES={
'Bench press':{z:[14,22,165],m:'chest tris delts',p:[{...lie,H:[74,69]},{...lie,H:[86,102]}],x:[bench,...legsB,bar]},
'Dumbbell bench press':{z:[14,22,165],m:'chest tris delts',p:[{...lie,H:[72,69]},{...lie,H:[84,106]}],x:[bench,...legsB,db]},
'Incline bench press':{m:'chest delts tris',p:[{h:[106,128],t:-45,F:[146,172],H:[82,50]},{h:[106,128],t:-45,F:[146,172],H:[96,84]}],x:[['l',[96,138],[50,92],8],['l',[92,142],[124,142],8],['l',[80,126],[80,176],5],['l',[116,145],[116,176],5],bar]},
'Back squat':{m:'quads glutes',p:[{...st,h:[97,100],t:4,r:1,H:[3,-1]},{...st,h:[76,138],t:36,r:1,H:[3,1],n:-18}],x:[['bar','S',-6,-3]]},
'Front squat':{m:'quads glutes',p:[{...st,h:[98,100],t:1,r:1,H:[12,-5]},{...st,h:[82,138],t:18,r:1,H:[12,-5],n:-8}],x:[['bar','S',11,-6]]},
'Deadlift':{m:'back glutes hams',p:[{h:[70,128],t:52,F:[96,172],H:[104,158],n:-20},{h:[97,99],t:0,F:[96,172],H:[104,104]}],x:[bar]},
'Romanian deadlift':{m:'hams glutes back',p:[{h:[98,99],t:0,F:[98,172],H:[106,104]},{h:[78,106],t:74,F:[98,172],H:[108,142],n:-20}],x:[bar]},
'Barbell row':{m:'back bis',p:[{h:[80,112],t:58,F:[98,172],H:[112,136],n:-20},{h:[80,112],t:58,F:[98,172],H:[96,106],n:-20}],x:[bar]},
'Dumbbell row':{m:'back bis',p:[{h:[76,108],t:76,F:[72,172],F2:[98,140],a2:80,H:[116,144],H2:[128,142],n:-14},{h:[76,108],t:76,F:[72,172],F2:[98,140],a2:80,H:[96,110],H2:[128,142],n:-14}],x:[['r',84,146,78,7],['l',[96,153],[96,176],5],['l',[150,153],[150,176],5],db]},
'Overhead press':{v:'f',m:'delts tris',p:[{y:99,H:[22,50]},{y:99,H:[21,7]}],x:[['bbar','H']]},
'Dumbbell shoulder press':{v:'f',m:'delts tris',p:[{y:122,H:[36,62],F:[17,172],sit:1},{y:122,H:[14,28],F:[17,172],sit:1}],x:[['r',72,64,56,66],['r',74,132,52,8],['l',[100,140],[100,176],7],['fdb','H']]},
'Hip thrust':{z:[24,42,140],m:'glutes hams',p:[{h:[106,150],t:-62,F:[144,172],H:[106,138]},{h:[110,118],t:-86,F:[144,172],H:[108,108],n:16}],x:[['r',38,126,34,50],['bar','P',2,-13]]},
'Leg press':{m:'quads glutes',p:[{h:[82,142],t:-38,F:[116,104],a:-52,H:[84,146],k:-1},{h:[82,142],t:-38,F:[135,91],a:-52,H:[84,146]}],x:[['l',[72,154],[36,106],9],['l',[72,154],[96,154],9],['l',[78,158],[78,176],5],['l',['A',4,-12],['A',20,8],9],['bar','A',24,-14]]},
'Leg extension':{m:'quads',p:[{h:[78,122],t:-10,F:[113,158],H:[84,130],a:10},{h:[78,122],t:-10,F:[151,114],H:[84,130],a:-70}],x:[['l',[66,134],[54,74],9],['l',[64,135],[112,135],9],['l',[84,138],[84,176],6],['l',[113,130],['A',0,0],4],['c',['A',7,-3],7]]},
'Leg curl':{z:[14,12,176],m:'hams',p:[{h:[104,116],t:90,F:[32,118],a:120,H:[158,142]},{h:[104,116],t:90,F:[62,82],a:-130,H:[158,142],k:-1}],x:[['r',62,125,104,8],['l',[78,133],[78,176],5],['l',[150,133],[150,176],5],['l',[68,126],['A',0,0],4],['c',['A',-3,-7],7]]},
'Calf raise':{m:'calves',p:[{h:[100,92],t:0,F:[100,166],a:26,H:[104,96],lift:0},{h:[100,80],t:0,F:[100,154],a:62,H:[104,84]}],x:[['r',96,170,40,8],db]},
'Bulgarian split squat':{m:'quads glutes',p:[{h:[92,102],t:8,F:[108,172],F2:[52,140],a2:110,H:[96,112]},{h:[84,130],t:14,F:[108,172],F2:[46,140],a2:110,H:[92,136]}],x:[['r',22,146,42,7],['l',[30,153],[30,176],5],['l',[56,153],[56,176],5],db]},
'Lunge':{m:'quads glutes',p:[{h:[92,100],t:2,F:[92,172],F2:[88,172],H:[94,108]},{h:[92,134],t:3,F:[122,172],F2:[52,164],a2:60,H:[94,140]}],x:[db]},
'Lat pulldown':{v:'f',m:'back bis',p:[{y:128,H:[40,46],F:[17,172],sit:1},{y:128,H:[38,82],F:[17,172],sit:1}],x:[['r',74,138,52,8],['l',[100,146],[100,176],7],['l',[60,-8],[140,-8],5],['l',[100,-8],['M',0,0],3],['lat','H']]},
'Seated cable row':{m:'back bis',p:[{h:[64,146],t:16,F:[132,158],a:-70,H:[116,112]},{h:[64,146],t:-6,F:[132,158],a:-70,H:[76,122]}],x:[['r',36,157,54,7],['l',[46,164],[46,176],5],['l',[142,138],[142,176],8],['l',[142,118],['H',0,0],3],['l',[172,176],[172,60],6],['l',[142,118],[172,118],3],['l',['H',0,-6],['H',0,6],5]]},
'Face pull':{m:'delts back',p:[{h:[78,100],t:-4,F:[84,172],F2:[66,172],H:[120,54]},{h:[78,100],t:-6,F:[84,172],F2:[66,172],H:[92,44],e:-1}],x:[['l',[168,176],[168,20],6],['l',[168,46],['H',0,0],3],['l',['H',0,-5],['H',0,6],5]]},
'Lateral raise':{v:'f',m:'delts',p:[{y:99,H:[24,104]},{y:99,H:[63,58]}],x:[['fdb','H']]},
'Biceps curl':{m:'bis',p:[{...st,h:[98,99],t:0,H:[106,104]},{...st,h:[98,99],t:-3,H:[112,64]}],x:[bar]},
'Hammer curl':{m:'bis',p:[{...st,h:[98,99],t:0,H:[103,105],H2:[112,66]},{...st,h:[98,99],t:0,H:[112,66],H2:[103,105]}],x:[['vdb','H']]},
'Triceps pushdown':{m:'tris',p:[{h:[88,100],t:10,F:[90,172],H:[118,70]},{h:[88,100],t:10,F:[90,172],H:[107,106]}],x:[['l',[152,176],[152,-4],6],['l',[152,-4],[122,-4],6],['l',[122,-4],['H',0,0],3],['l',['H',-7,0],['H',7,0],5]]},
'Skull crusher':{z:[14,22,165],m:'tris',p:[{...lie,H:[66,68]},{...lie,H:[44,92]}],x:[bench,...legsB,bar]},
'Chest fly':{v:'f',m:'chest delts',p:[{y:122,H:[62,74],F:[17,172],sit:1},{y:122,H:[9,84],F:[17,172],sit:1,u:.72}],x:[['r',76,60,48,72],['r',74,132,52,8],['l',[100,140],[100,176],7],['l',['H',0,-13],['H',0,9],6],['l',['G',0,-13],['G',0,9],6]]},
'Shrug':{v:'f',m:'traps',p:[{y:99,H:[25,104]},{y:99,H:[25,95],up:9}],x:[['bbar','H']]},
'Power clean':{d:4,m:'back glutes quads',p:[{h:[70,128],t:52,F:[96,172],H:[104,158],n:-20},{h:[92,103],t:14,F:[98,172],H:[106,108]},{h:[100,92],t:-4,F:[100,164],a:48,H:[110,70],e:-1},{h:[88,122],t:10,F:[100,172],H:[106,74]},{h:[98,100],t:0,F:[100,172],H:[110,54]},{h:[98,100],t:0,F:[100,172],H:[106,104]}],x:[bar]},
'Kettlebell swing':{m:'glutes hams back',p:[{h:[74,112],t:66,F:[98,172],H:[86,134],n:-20},{h:[97,99],t:-3,F:[98,172],H:[142,62]}],x:[['kb','H']]},
'Pull-up':{v:'f',m:'back bis',p:[{...hang,H:[34,14]},{...hang,y:80,H:[34,14],F:[8,148]}],x:rail},
'Chin-up':{v:'f',m:'bis back',p:[{...hang,H:[15,14]},{...hang,y:78,H:[15,14],F:[8,148]}],x:rail},
'Push-up':{z:[0,30,170],m:'chest tris',p:[{h:[92,146],t:72,F:[22,170],a:88,H:[136,174],n:-8},{h:[92,160],t:87,F:[22,170],a:88,H:[136,174],n:-14}],x:[]},
'Dip':{m:'tris chest',p:[{h:[98,106],t:8,F:[76,144],a:60,H:[104,110]},{h:[92,130],t:20,F:[68,166],a:60,H:[104,110]}],x:[['l',[60,112],[146,112],6],['l',[72,112],[72,176],5],['l',[136,112],[136,176],5]]},
'Sit-up':{z:[12,40,150],m:'abs',p:[{h:[92,166],t:-88,F:[140,172],r:1,H:[-5,-9]},{h:[92,164],t:14,F:[140,172],r:1,H:[8,-12]}],x:[]},
'Hanging leg raise':{m:'abs',p:[{h:[98,104],t:0,F:[98,176],a:50,H:[100,16]},{h:[94,104],t:-6,F:[160,102],a:-50,H:[100,16]}],x:[['c',[100,14],5],['l',[60,14],[140,14],3]]},
'Burpee':{d:5,m:'chest quads abs',p:[{h:[98,99],t:0,F:[98,172],H:[104,104]},{h:[80,142],t:62,F:[92,172],H:[122,174]},{h:[84,146],t:72,F:[14,170],a:88,H:[128,174]},{h:[84,160],t:87,F:[14,170],a:88,H:[128,174]},{h:[84,146],t:72,F:[14,170],a:88,H:[128,174]},{h:[80,142],t:62,F:[92,172],H:[122,174]},{h:[98,82],t:0,F:[98,156],a:60,H:[104,-10]}],x:[]},
'Box jump':{d:4,m:'quads glutes calves',p:[{h:[58,99],t:0,F:[58,172],H:[60,104]},{h:[42,132],t:40,F:[60,172],H:[34,112]},{h:[78,72],t:10,F:[88,128],a:20,H:[108,34]},{h:[110,104],t:32,F:[128,134],H:[146,92]},{h:[126,61],t:0,F:[128,134],H:[130,66]},{h:[90,84],t:10,F:[78,146],a:30,H:[100,84]}],x:[['r',106,142,54,36]]},
'Run':{c:1,d:.95,m:'quads hams calves',p:run,x:[]},
'Treadmill':{c:1,d:1.05,m:'quads hams calves',p:run,x:mill},
'Sprint':{c:1,d:.62,m:'quads hams glutes calves',p:run.map(q=>({...q,t:22,n:-12,H:[q.H[0]+10,q.H[1]-2],H2:[q.H2[0]+10,q.H2[1]-2]})),x:[]},
'Hike':{c:1,d:1.7,m:'quads glutes calves',p:walk.map(q=>({...q,t:11,n:-8,H:[q.H[0]+6,q.H[1]],H2:[q.H2[0]+6,q.H2[1]]})),x:[['r',['S',-30,2],19,32]]},
'Incline walk':{c:1,d:1.5,m:'glutes hams calves',p:walk.map(q=>({...q,h:[q.h[0],q.h[1]-3],t:10,n:-6,F:[q.F[0],q.F[1]-3-(q.F[0]-100)*.2],F2:[q.F2[0],q.F2[1]-3-(q.F2[0]-100)*.2],a:q.a-10,a2:q.a2-10,H:[q.H[0]+6,q.H[1]-3],H2:[q.H2[0]+6,q.H2[1]-3]})),x:[['l',[40,188],[166,163],7],['l',[156,176],[166,72],5],['l',[166,72],[150,68],5]]},
'Exercise bike':{c:1,d:1.2,m:'quads hams calves',p:bike(()=>({H:[126,88]})),x:[...bikeX,['ring',[136,150],20],['l',[128,92],[120,88],5]]},
'Air bike':{c:1,d:1.1,m:'quads hams delts',p:bike(w=>({H:[124-11*Math.cos(w),80],H2:[124+11*Math.cos(w),80]})),x:[...bikeX,['ring',[142,146],27],['ring',[142,146],9],['l',['H',0,-5],[128,146],5],['l',['I',0,-5],[128,146],4]]},
'Ski erg':{d:2.2,m:'back tris abs',p:[{h:[86,99],t:4,F:[90,172],H:[114,26],H2:[118,28]},{h:[68,116],t:46,F:[90,172],H:[92,122],H2:[96,122],n:-18}],x:[['l',[164,176],[164,2],8],['l',[164,4],[146,4],6],['ring',[164,26],13],['l',[146,4],['H',0,0],3]]},
'Stair climber':{d:1.5,m:'quads glutes calves',p:[{h:[90,84],t:9,F:[106,134],F2:[96,158],a:0,H:[126,76]},{h:[90,84],t:9,F:[96,158],F2:[106,134],a:0,H:[126,76]}],x:[['l',[60,176],[166,176],6],['l',[150,176],[136,66],6],['l',[138,78],[118,78],5],['l',['A',-10,8],['A',18,8],6],['l',['B',-10,8],['B',18,8],5],['l',['A',18,8],[147,152],4],['l',['B',18,8],[147,152],4]]},
'Jumping jacks':{v:'f',c:1,d:1.2,m:'calves delts quads',p:[{y:99,H:[25,103],F:[7,172]},{y:91,H:[65,60],F:[18,162]},{y:103,H:[24,8],F:[33,172]},{y:91,H:[65,60],F:[18,162]}],x:[]},
'High knees':{d:.75,m:'quads abs calves',p:[{h:[98,97],t:2,F:[100,170],F2:[122,128],a:8,a2:24,H:[118,74],H2:[86,92]},{h:[98,97],t:2,F:[122,128],F2:[100,170],a:24,a2:8,H:[86,92],H2:[118,74]}],x:[]},
'Mountain climber':{z:[0,30,170],d:.9,m:'abs quads delts',p:[{h:[90,136],t:76,F:[24,168],F2:[92,164],a:88,a2:60,H:[134,174],n:-12},{h:[90,136],t:76,F:[92,164],F2:[24,168],a:60,a2:88,H:[134,174],n:-12}],x:[]},
'Battle ropes':{d:.7,m:'delts back abs',p:[{h:[52,116],t:26,F:[62,172],F2:[44,172],H:[104,74],H2:[102,112],n:-10},{h:[52,116],t:26,F:[62,172],F2:[44,172],H:[102,112],H2:[104,74],n:-10}],x:[['whip','I',.5],['whip','H',0]]},
'Shadow boxing':{d:1.1,m:'delts tris abs',p:[{h:[88,101],t:8,F:[106,172],F2:[70,170],a2:30,H:[142,56],H2:[108,54]},{h:[91,101],t:12,F:[106,172],F2:[70,168],a2:45,H:[112,54],H2:[146,58]}],x:[['c',['I',3,0],7.5],['c',['H',3,0],7.5]]},
'Walk':{c:1,d:1.5,m:'quads hams calves',p:walk,x:[]},
'Cycle':{c:1,d:1.3,m:'quads hams calves',p:circ(98,148,14,(a,b)=>({h:[72,92],t:42,F:[a[0]-5,a[1]-4],F2:[b[0]-5,b[1]-4],H:[136,90],n:-22})),x:[['l',[70,104],[98,148],5],['l',[98,148],[134,98],5],['l',[98,148],[150,150],5],['l',[134,98],[150,150],5],['l',[60,103],[82,103],7],['l',[132,94],[142,94],5],['ring',[150,152],24],['ring',[46,152],24],['l',[98,148],[46,152],5],['l',[70,104],[46,152],4],['l',[98,148],['A',5,4],4]]},
'Row erg':{d:2.6,m:'back quads',p:[{h:[78,146],t:26,F:[134,152],a:-46,H:[130,118]},{h:[62,146],t:4,F:[134,152],a:-46,H:[112,118]},{h:[62,146],t:-20,F:[134,152],a:-46,H:[72,124]},{h:[62,146],t:4,F:[134,152],a:-46,H:[112,118]}],x:[['l',[24,164],[150,164],5],['l',[30,164],[30,176],5],['r',['P',-13,10],26,6],['l',[136,146],[144,164],6],['ring',[164,144],20],['l',[156,128],['H',0,0],3],['l',['H',0,-6],['H',0,6],5]]},
'Swim':{c:1,d:2,m:'back delts',p:circ(118,104,38,(a,b,w)=>({h:[86,112],t:86,H:[132+44*Math.cos(w),110+26*Math.sin(w)],H2:[132-44*Math.cos(w),110-26*Math.sin(w)],F:[16,114+8*Math.sin(2*w)],F2:[16,114-8*Math.sin(2*w)],a:150,a2:150,n:-10})),x:[['wave',100]]},
'Elliptical':{c:1,d:1.6,m:'quads glutes',p:circ(92,156,18,(a,b,w)=>({h:[92,92+2*Math.sin(2*w)],t:5,F:[92+26*Math.cos(w),158+9*Math.sin(w)],F2:[92-26*Math.cos(w),158-9*Math.sin(w)],H:[122-13*Math.cos(w),70],H2:[122+13*Math.cos(w),70]})),x:[['ring',[158,150],22],['l',[36,176],[182,176],6],['l',['A',-14,7],['A',18,7],5],['l',['B',-14,7],['B',18,7],5],['l',['A',14,7],[158,150],4],['l',['H',0,-8],[140,140],5],['l',['I',0,-8],[140,140],4]]},
'Plank':{z:[0,34,168],d:3.4,m:'abs',p:[{h:[88,150],t:82,F:[16,170],a:88,H:[150,174],n:-6},{h:[88,152],t:84,F:[16,170],a:88,H:[150,174],n:-6}],x:[]},
'Side plank':{z:[0,34,168],d:3.4,m:'abs',p:[{h:[88,150],t:70,F:[18,172],a:0,H:[148,174],H2:[128,86],e:1,n:2},{h:[88,152],t:71.5,F:[18,172],a:0,H:[148,174],H2:[128,88],n:2}],x:[]},
'Dead hang':{v:'f',d:3.4,m:'back',p:[{...hang,H:[22,14]},{...hang,y:113,H:[22,14],F:[9,183]}],x:rail},
'Wall sit':{d:3.4,m:'quads',p:[{h:[70,134],t:0,F:[107,171],H:[92,122]},{h:[70,135],t:0,F:[107,171],H:[92,123]}],x:[['r',44,30,12,148]]},
'Skipping':{v:'f',d:.8,m:'calves',p:[{y:99,H:[32,100],F:[6,173],w:0},{y:90,H:[33,100],F:[6,164],w:1}],x:[['rope']]}
};
/* More exercises. like() reuses another one's drawing with its own muscles; full() has its own keyframes, laid out for the 3D figure in poses.js. */
const like=(n,b,m,o)=>MOVES[n]={...MOVES[b],m,...o},full=(n,m,p,o)=>MOVES[n]={m,p,x:[],...o};
const S0={h:[98,100],t:0,F:[100,172]},SQ={h:[72,136],t:36,F:[100,172],n:-20},SU={h:[92,167],t:-88,F:[140,172]},KN={h:[84,138],t:4,F:[50,167],a:90},QD={h:[74,136],t:84,F:[38,167],a:90,n:-20},SIT={h:[82,128],t:-4,F:[118,172]};
like('Close-grip bench press','Bench press','tris chest delts');
full('Decline bench press','chest tris delts',[{h:[112,112],t:-105,F:[142,160],H:[77,74]},{h:[112,112],t:-105,F:[142,160],H:[88,101]}]);
like('Incline dumbbell press','Incline bench press','chest delts tris');
full('Machine chest press','chest tris delts',[{...SIT,H:[98,99]},{...SIT,H:[123,97]}]);
full('Dumbbell fly','chest delts',[{h:[112,125],t:-90,F:[150,172],H:[77,79]},{h:[112,125],t:-90,F:[150,172],H:[78,118]}]);
full('Cable crossover','chest delts',[{y:100,H:[60,84],F:[9,172]},{y:100,H:[6,104],F:[9,172]}],{v:'f'});
full('Machine shoulder press','delts tris',[{...SIT,H:[86,76]},{...SIT,H:[84,45]}]);
like('Arnold press','Dumbbell shoulder press','delts tris');
full('Push press','delts tris quads',[{y:99,H:[25,60],F:[9,172]},{y:109,H:[25,70],F:[9,172]},{y:99,H:[26,14],F:[9,172]}],{v:'f',d:3.4});
full('Front raise','delts',[{...S0,H:[107,111]},{...S0,H:[145,66]}]);
full('Rear delt fly','delts back',[{h:[78,104],t:66,F:[98,172],H:[113,136],n:-20},{h:[78,104],t:66,F:[98,172],H:[111,90],n:-20}]);
full('Reverse pec deck','delts back',[{y:128,H:[8,90],F:[15,172]},{y:128,H:[60,90],F:[15,172]}],{v:'f'});
full('Cable lateral raise','delts',[{y:99,H:[8,108],H2:[23,96],F:[9,172]},{y:99,H:[64,62],H2:[23,96],F:[9,172]}],{v:'f'});
full('Upright row','delts traps',[{y:99,H:[11,111],F:[9,172]},{y:99,H:[11,74],F:[9,172]}],{v:'f'});
like('T-bar row','Barbell row','back bis');
full('Chest-supported row','back bis',[{h:[84,122],t:50,F:[42,166],a:50,H:[113,146],n:-14},{h:[84,122],t:50,F:[42,166],a:50,H:[98,117],n:-14}]);
full('Machine row','back bis',[{h:[78,130],t:4,F:[118,170],H:[123,94]},{h:[78,130],t:0,F:[118,170],H:[90,103]}]);
like('Close-grip pulldown','Lat pulldown','back bis');
full('Straight-arm pulldown','back tris',[{h:[84,102],t:18,F:[90,172],H:[136,52]},{h:[84,102],t:18,F:[90,172],H:[104,112]}]);
full('Dumbbell pullover','back chest tris',[{h:[112,125],t:-90,F:[150,172],H:[77,79]},{h:[112,125],t:-90,F:[150,172],H:[36,113]}]);
like('Rack pull','Deadlift','back glutes traps');
like('Sumo deadlift','Deadlift','glutes inner back');
like('Trap bar deadlift','Deadlift','quads glutes back');
full('Good morning','hams back glutes',[{h:[97,101],t:4,F:[100,172]},{h:[76,105],t:70,F:[100,172],n:-24}]);
like('Dumbbell curl','Biceps curl','bis');like('Cable curl','Biceps curl','bis');like('Reverse curl','Biceps curl','fore bis');
full('Preacher curl','bis',[{h:[76,128],t:14,F:[112,172],H:[118,121]},{h:[76,128],t:14,F:[112,172],H:[104,79]}]);
full('Incline dumbbell curl','bis',[{h:[106,128],t:-45,F:[146,172],H:[81,148]},{h:[106,128],t:-45,F:[146,172],H:[99,104]}]);
full('Concentration curl','bis',[{h:[80,130],t:35,F:[112,172],H:[112,143],H2:[116,121],n:10},{h:[80,130],t:35,F:[112,172],H:[113,95],H2:[116,121],n:10}]);
like('Rope pushdown','Triceps pushdown','tris');
full('Overhead triceps extension','tris',[{...S0,H:[76,46]},{...S0,H:[98,11]}]);
full('Triceps kickback','tris',[{h:[76,108],t:76,F:[74,172],F2:[62,143],a:0,a2:88,H:[97,127],H2:[118,149],n:-14},{h:[76,108],t:76,F:[74,172],F2:[62,143],a:0,a2:88,H:[66,105],H2:[118,149],n:-14}]);
full('Wrist curl','fore',[{h:[72,130],t:32,F:[110,172],H:[121,129],n:10},{h:[72,130],t:32,F:[110,172],H:[118,117],n:10}],{d:2.2});
like('Goblet squat','Front squat','quads glutes');
full('Hack squat','quads glutes',[{h:[103,97],t:-22,F:[130,164],a:-20},{h:[115,127],t:-22,F:[130,164],a:-20}]);
full('Smith machine squat','quads glutes',[{h:[99,102],t:2,F:[108,172]},{h:[84,138],t:22,F:[108,172],n:-10}]);
full('Reverse lunge','quads glutes',[{h:[100,100],t:0,F:[102,172],F2:[100,172],H:[99,111]},{h:[78,132],t:6,F:[104,172],F2:[32,164],a2:60,a:0,H:[82,143]}]);
full('Walking lunge','quads glutes',[{h:[98,100],t:0,F:[100,172],F2:[100,172],a:0,a2:0,H:[98,111]},{h:[94,132],t:3,F:[126,172],F2:[54,164],a:0,a2:60,H:[97,143]},{h:[98,100],t:0,F:[100,172],F2:[100,172],a:0,a2:0,H:[98,111]},{h:[94,132],t:3,F:[54,164],F2:[126,172],a:60,a2:0,H:[97,143]}],{d:4.4});
full('Step-up','quads glutes',[{h:[94,102],t:10,F:[126,140],F2:[90,172],H:[100,112]},{h:[124,69],t:0,F:[126,140],F2:[122,140],H:[124,80]}]);
full('Seated leg curl','hams',[{h:[78,122],t:-10,F:[149,128],a:-46,H:[82,136]},{h:[78,122],t:-10,F:[99,154],a:26,H:[82,136]}]);
full('Seated calf raise','calves',[{h:[72,128],t:4,F:[106,165],a:-14,H:[103,122]},{h:[72,128],t:4,F:[111,156],a:34,H:[104,114]}]);
full('Hip abduction','glutes',[{y:128,F:[8,172],H:[21,134]},{y:128,F:[31,172],H:[21,134]}],{v:'f'});
full('Hip adduction','inner',[{y:128,F:[31,172],H:[21,134]},{y:128,F:[8,172],H:[21,134]}],{v:'f'});
full('Cable kickback','glutes hams',[{h:[86,103],t:24,F:[86,168],F2:[88,172],a:4,a2:0,H:[128,86],n:-10},{h:[88,102],t:30,F:[32,143],F2:[88,172],a:40,a2:0,H:[128,86],n:-14}]);
full('Single-leg Romanian deadlift','hams glutes back',[{h:[98,100],t:0,F:[92,171],F2:[98,172],a:0,a2:0,H:[100,111]},{h:[90,102],t:78,F:[18,104],F2:[98,172],a:88,a2:0,H:[126,143],n:-20}]);
like('Dumbbell Romanian deadlift','Romanian deadlift','hams glutes back');
full('Cable pull-through','glutes hams back',[{h:[72,110],t:62,F:[98,172],H:[84,132],n:-20},{h:[98,100],t:-2,F:[98,172],H:[107,108]}]);
full('Thruster','quads delts glutes',[{h:[80,138],t:16,F:[100,172],H:[106,96]},{h:[98,100],t:0,F:[100,172],H:[112,64]},{h:[98,100],t:0,F:[100,172],H:[102,12]},{h:[98,100],t:0,F:[100,172],H:[112,64]}],{d:4});
full('Clean and jerk','back quads delts',[{h:[70,133],t:60,F:[98,172],H:[104,164],n:-20},{h:[90,106],t:22,F:[98,172],H:[107,122]},{h:[100,92],t:-4,F:[100,162],a:36,H:[109,76]},{h:[88,122],t:10,F:[100,172],H:[108,83]},{h:[98,100],t:0,F:[100,172],H:[112,64]},{h:[96,106],t:0,F:[100,172],H:[111,70]},{h:[98,100],t:0,F:[100,172],H:[102,12]},{h:[98,100],t:0,F:[100,172],H:[112,64]},{h:[98,100],t:0,F:[100,172],H:[108,111]}],{d:7});
like("Farmer's walk",'Walk','fore traps quads');
full('Cable crunch','abs',[{...KN,t:14},{...KN,h:[80,140],t:74,n:24}]);
full('Bodyweight squat','quads glutes',[{...S0,H:[104,110]},{...SQ,H:[139,103]}]);
full('Jump squat','quads glutes calves',[{...S0,H:[104,110]},{...SQ,H:[139,103]},{h:[98,78],t:0,F:[98,150],a:55,H:[102,90]},{...S0,H:[108,109]}],{d:2.8});
full('Glute bridge','glutes hams',[{h:[92,166],t:-88,F:[122,172],H:[88,180]},{h:[82,145],t:-126,F:[122,172],H:[88,180],n:36}]);
full('Single-leg glute bridge','glutes hams',[{h:[92,166],t:-88,F:[122,172],F2:[158,136],a2:-60,a:0,H:[88,180]},{h:[82,145],t:-126,F:[122,172],F2:[147,108],a2:-60,a:0,H:[88,180],n:36}]);
full('Crunch','abs',[SU,{...SU,t:-56,n:10}],{d:2.4});
full('Leg raise','abs',[{h:[80,166],t:-88,F:[152,164],a:-55,H:[78,180]},{h:[80,166],t:-88,F:[84,93],a:-140,H:[78,180]}]);
full('Flutter kicks','abs quads',[{h:[80,166],t:-84,F:[151,142],F2:[152,162],a:-50,H:[78,180]},{h:[80,166],t:-84,F:[152,162],F2:[151,142],a:-50,H:[78,180]}],{d:.9});
full('Bicycle crunch','abs',[{h:[90,166],t:-56,F:[158,142],F2:[104,130],a:-50,a2:-40,n:8},{h:[90,166],t:-56,F:[104,130],F2:[158,142],a:-40,a2:-50,n:8}],{d:1.8});
full('V-up','abs',[{h:[92,166],t:-86,F:[164,168],a:-50,H:[8,166]},{h:[92,166],t:-62,F:[158,138],a:-60,H:[52,98]},{h:[92,166],t:-34,F:[142,112],a:-80,H:[110,114]},{h:[92,166],t:-62,F:[158,138],a:-60,H:[52,98]}],{d:3.4});
full('Russian twist','abs',[{h:[92,167],t:-30,F:[140,164],n:10},{h:[92,167],t:-30,F:[140,164],n:10}],{d:1.9});
full('Dead bug','abs',[{h:[86,166],t:-88,F:[124,130],F2:[158,156],a:-60,H:[6,160],H2:[48,120]},{h:[86,166],t:-88,F:[124,130],F2:[124,130],a:-60,H:[48,120],H2:[48,120]},{h:[86,166],t:-88,F:[158,156],F2:[124,130],a:-60,H:[48,120],H2:[6,160]},{h:[86,166],t:-88,F:[124,130],F2:[124,130],a:-60,H:[48,120],H2:[48,120]}],{d:4.4});
full('Hollow hold','abs',[{h:[92,165],t:-72,F:[162,150],a:-50,H:[12,133],n:8},{h:[92,165],t:-71,F:[162,148],a:-50,H:[12,131],n:8}],{d:3.4});
like('Toes to bar','Hanging leg raise','abs back');like('Hanging knee raise','Hanging leg raise','abs');
full('Ab wheel rollout','abs back',[{h:[76,142],t:50,F:[36,167],a:90,H:[127,173],n:-10},{h:[96,156],t:82,F:[36,167],a:90,H:[177,173],n:-6}],{d:3.4});
like('Diamond push-up','Push-up','tris chest');
full('Incline push-up','chest tris',[{h:[82,122],t:56,F:[22,165],a:88,H:[122,143],n:-8},{h:[92,141],t:72,F:[22,165],a:88,H:[122,143],n:-8}]);
full('Decline push-up','chest delts tris',[{h:[95,135],t:90,F:[22,136],a:88,H:[133,180],n:-14},{h:[94,152],t:103,F:[22,136],a:88,H:[133,180],n:-20}]);
full('Pike push-up','delts tris',[{h:[90,106],t:138,F:[52,167],a:60,H:[124,180]},{h:[92,112],t:146,F:[52,167],a:62,H:[128,180],n:-14}]);
full('Bench dip','tris chest',[{h:[106,131],t:0,F:[164,172],a:-20,H:[88,138]},{h:[108,151],t:4,F:[164,172],a:-20,H:[88,138]}]);
full('Inverted row','back bis',[{h:[78,156],t:-79,F:[150,172],a:-55,H:[46,100]},{h:[84,136],t:-62,F:[150,172],a:-55,H:[46,100]}]);
full('Back extension','back glutes hams',[{h:[100,108],t:122,F:[48,160],a:45,n:0},{h:[100,108],t:45,F:[48,160],a:45,n:-6}]);
full('Superman','back glutes',[{h:[92,167],t:90,F:[20,168],a:145,H:[172,172],n:-10},{h:[92,167],t:76,F:[22,148],a:125,H:[172,146],n:-16}],{d:3});
full('Bird dog','abs glutes back',[{...QD,F2:[38,167],a2:90,H:[112,180],H2:[112,180]},{...QD,F:[2,132],F2:[38,167],a2:90,H:[112,180],H2:[160,128]},{...QD,F2:[38,167],a2:90,H:[112,180],H2:[112,180]},{...QD,F2:[2,132],a2:90,H:[160,128],H2:[112,180]}],{d:5});
full('Donkey kick','glutes hams',[{...QD,F2:[38,167],a2:90,H:[112,180]},{...QD,F:[50,94],a:185,F2:[38,167],a2:90,H:[112,180]}]);
full('Nordic curl','hams',[{h:[82,138],t:0,F:[44,167],a:90},{h:[108,151],t:50,F:[44,167],a:90}],{d:3.6});
full('Ball slam','back abs delts',[{h:[98,97],t:-4,F:[98,170],a:8,H:[104,6]},{h:[92,108],t:14,F:[98,172],H:[143,72]},{h:[74,128],t:54,F:[98,172],H:[118,146],n:-10},{h:[92,108],t:14,F:[98,172],H:[143,72]}],{d:2.4});
full('Bear crawl','abs quads delts',[{h:[70,132],t:88,F:[72,164],F2:[52,164],a:62,H:[104,180],H2:[116,180],n:-20},{h:[70,132],t:88,F:[62,164],F2:[62,156],a:62,H:[110,180],H2:[110,172],n:-20},{h:[70,132],t:88,F:[52,164],F2:[72,164],a:62,H:[116,180],H2:[104,180],n:-20},{h:[70,132],t:88,F:[62,156],F2:[62,164],a:62,H:[110,172],H2:[110,180],n:-20}],{c:1,d:1.5});
const R=Math.PI/180,mix=(a,b,k)=>a+(b-a)*k,f1=n=>Math.round(n*10)/10;
function ik(a,b,l1,l2,s){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.01;const D=Math.min(l1+l2-.05,Math.max(Math.abs(l1-l2)+.5,d));dx/=d;dy/=d;const e=[a[0]+dx*D,a[1]+dy*D],q=(l1*l1-l2*l2+D*D)/(2*D),h=Math.sqrt(Math.max(0,l1*l1-q*q));return[[a[0]+dx*q-dy*h*s,a[1]+dy*q+dx*h*s],e]}
const arm=(a,b,c,w)=>line(a,b,13,'#1450b4')+line(b,c,12,'#1450b4')+line(a,b,9,w||W)+line(b,c,8,W);
const line=(a,b,w,c,o='')=>`<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${c}" stroke-width="${w}"${o}/>`;
const dot=(a,r,c,o='')=>`<circle cx="${f1(a[0])}" cy="${f1(a[1])}" r="${r}" fill="${c}"${o}/>`;
const side=(a,b,o,s,e)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,n=[dy/d*o,-dx/d*o];return[[a[0]+dx*s+n[0],a[1]+dy*s+n[1]],[a[0]+dx*e+n[0],a[1]+dy*e+n[1]]]};
const KEYS={h:[100,99],t:0,H:[104,104],F:[100,172],a:0,n:0,y:99,u:1,up:0};
self.poseAt=poseAt;function poseAt(m,t){
  const P=m.p,n=P.length,x=((t%1)+1)%1*n,i=Math.floor(x)%n,fr=x-Math.floor(x),A=P[i],B=P[(i+1)%n];
  const full=q=>{const o={...q};for(const k in KEYS)o[k]??=KEYS[k];if(m.v==='f'&&!q.F)o.F=[9,172];o.H2??=m.v==='f'?o.H:[o.H[0]+(o.r?0:4),o.H[1]-1];o.F2??=[o.F[0]+5,o.F[1]-1.5];o.a2??=o.a;return o};
  const a=full(A),b=full(B),o={r:a.r,e:a.e??1,k:a.k??-1,sit:a.sit,i};
  if(m.c){const z=full(P[(i+n-1)%n]),w=full(P[(i+2)%n]),cr=(p,q,r,s)=>.5*(2*q+(r-p)*fr+(2*p-5*q+4*r-s)*fr*fr+(3*q-p-3*r+s)*fr**3);
    for(const k of['h','H','H2','F','F2'])o[k]=[0,1].map(j=>cr(z[k][j],a[k][j],b[k][j],w[k][j]));for(const k of['t','a','a2','n','y','u','up'])o[k]=cr(z[k],a[k],b[k],w[k])}
  else{const s=Math.min(1,Math.max(0,(fr-.08)/.84)),k=(1-Math.cos(Math.PI*s))/2;for(const q of['h','H','H2','F','F2'])o[q]=[mix(a[q][0],b[q][0],k),mix(a[q][1],b[q][1],k)];for(const q of['t','a','a2','n','y','u','up'])o[q]=mix(a[q],b[q],k);if((b.e??1)!==o.e&&k>.5)o.e=b.e??1}
  o.x=x;return o}
function props(m,J,t,late){return m.x.map(p=>{const at=q=>typeof q==='string'?J[q]:typeof q[0]==='string'?[J[q[0]][0]+q[1],J[q[0]][1]+q[2]]:q,k=p[0],held=/^(bar|db|vdb|kb|bbar|fdb|lat|rope)$/.test(k);if(held!==late)return'';
  const c=held&&k!=='rope'?at([p[1],p[2]||0,p[3]||0]):0;
  if(k==='l')return line(at(p[1]),at(p[2]),p[3],G);
  if(k==='r'){const o=typeof p[1]==='number'?[p[1],p[2]]:at(p[1]),z=typeof p[1]==='number'?p.slice(3):p.slice(2);return`<rect x="${f1(o[0])}" y="${f1(o[1])}" width="${z[0]}" height="${z[1]}" rx="3" fill="${G}" opacity="${z[1]>30?.45:1}"/>`}
  if(k==='c')return dot(at(p[1]),p[2],G);
  if(k==='ring')return dot(p[1],p[2],'none',` stroke="${G}" stroke-width="4"`);
  if(k==='wave')return[0,1].map(r=>`<path d="M-20 ${p[1]+26+r*16}${[...Array(7)].map((_,i)=>`q10 ${i%2?7:-7} 20 0 t20 0`).join('')}" fill="none" stroke="${G}" stroke-width="4" opacity="${r?.45:.9}"/>`).join('');
  if(k==='whip'){const q=J[p[1]],n=24;let d='';for(let i=0;i<=n;i++){const z=i/n,e=Math.min(1,z*5)*(1-z);d+=(i?'L':'M')+f1(q[0]+(196-q[0])*z)+' '+f1(q[1]+(172-q[1])*Math.min(1,z*1.5)*(1-.1*(1-z))+Math.sin((z*2.5-t-p[2])*2*Math.PI)*17*e)}return`<path d="${d}" fill="none" stroke="${RED}" stroke-width="5" stroke-linejoin="round" opacity="${p[2]?.6:1}"/>`}
  if(k==='bar')return dot(c,16,'none',` stroke="${RED}" stroke-width="5"`)+dot(c,4,W);
  if(k==='db')return dot(c,7.5,RED)+dot(c,2.5,W);
  if(k==='vdb')return[[J.I,.6],[c,1]].map(([q,o])=>`<g opacity="${o}">${line([q[0]-8,q[1]-4],[q[0]+8,q[1]+4],4,W)}${line([q[0]-8,q[1]-4],[q[0]-8.1,q[1]-4],11,RED)}${line([q[0]+8,q[1]+4],[q[0]+8.1,q[1]+4],11,RED)}</g>`).join('');
  if(k==='kb')return dot([c[0]+4,c[1]+9],9,RED)+dot([c[0]+1,c[1]+1],5,'none',` stroke="${RED}" stroke-width="3.5"`);
  if(k==='bbar')return line([28,c[1]],[172,c[1]],4,G)+[36,164].map(x=>line([x,c[1]-14],[x,c[1]+14],7,RED)).join('')+[46,154].map(x=>line([x,c[1]-9],[x,c[1]+9],5,RED)).join('');
  if(k==='fdb')return[J.H,J.G].map(q=>line([q[0]-8,q[1]],[q[0]+8,q[1]],4,W)+line([q[0]-8,q[1]-4],[q[0]-8,q[1]+4],6,RED)+line([q[0]+8,q[1]-4],[q[0]+8,q[1]+4],6,RED)).join('');
  if(k==='lat')return line([52,c[1]],[148,c[1]],5,W)+line([52,c[1]],[46,c[1]+7],5,W)+line([148,c[1]],[154,c[1]+7],5,W);
  if(k==='rope'){const y=J.H[1]-104*Math.cos(t*2*Math.PI);return`<path d="M${f1(J.G[0])} ${f1(J.G[1])}C10 ${f1(y)} 190 ${f1(y)} ${f1(J.H[0])} ${f1(J.H[1])}" fill="none" stroke="${RED}" stroke-width="3.5"/>`}
  return''}).join('')}
self.drawMove=(name,t=0)=>{
  const m=MOVES[name],o=poseAt(m,t),mu=new Set(m.m.split(' ')),has=x=>mu.has(x);let b='',J;
  if(m.v==='f'){
    const sy=o.y-T-o.up,hy=o.y,sh=16,hp=8;let limbs='',over='';J={M:[100,o.H[1]]};
    for(const s of[1,-1]){const S=[sh,sy+3],[E,H]=ik(S,o.H,UA*o.u,FA*o.u,o.H[1]<S[1]+8&&!(o.H[0]>50)?1:-1),P=[hp,hy];
      let K,A;if(o.sit){K=[19,hy+13];A=o.F}else[K,A]=ik(P,o.F,TH,SH,-1);
      const X=q=>[100+s*q[0],q[1]];J[s>0?'H':'G']=X(H);
      limbs+=line(X(P),X(K),13,has('quads')||has('inner')?Y:W)+line(X(K),X(A),10,has('calves')?Y:W)+line(X(A),X([A[0]+4,A[1]+4]),8,W);
      
      if(has('back'))over+=line(X([13,sy+10]),X([8,sy+30]),6,Y);
      if(has('chest'))over+=line(X([4,sy+13]),X([11,sy+11]),9,Y);
      if(has('traps'))over+=line(X([3,sy-5]),X([15,sy+1]),7,Y);
      over+=arm(X(S),X(E),X(H),has('tris')||has('bis')?Y:W)+dot(X(H),4.5,W)+dot(X(S),7,has('delts')?Y:W)}
    b=limbs+`<path d="M${100-sh} ${f1(sy+3)}L${100+sh} ${f1(sy+3)}L${100+hp} ${f1(hy)}L${100-hp} ${f1(hy)}Z" fill="${W}" stroke="${W}" stroke-width="10" stroke-linejoin="round"/>`+line([100,sy],[100,sy-6+o.up*.7],8,W)+dot([100,sy-15+o.up],10,W)+over;
  }else{
    const v=[Math.sin(o.t*R),-Math.cos(o.t*R)],P=o.h,S=[P[0]+v[0]*T,P[1]+v[1]*T],q=(o.t+o.n)*R,hd=[S[0]+Math.sin(q)*17,S[1]-Math.cos(q)*17],rel=h=>o.r?[S[0]+h[0],S[1]+h[1]]:h;
    const[E,H]=ik(S,rel(o.H),UA,FA,o.e),[E2,H2]=ik(S,rel(o.H2),UA,FA,o.e),[K,A]=ik(P,o.F,TH,SH,o.k),[K2,A2]=ik(P,o.F2,TH,SH,o.k),toe=(A,a)=>[A[0]+Math.cos(a*R)*12,A[1]+Math.sin(a*R)*12+(Math.abs(a)<5?1.5:0)];
    J={H,I:H2,A,B:A2,P,S,K,M:H};const z=(q,w)=>line(q[0],q[1],w,Y);
    b=line(S,E2,9,FAR)+line(E2,H2,8,FAR)+line(P,K2,13,FAR)+line(K2,A2,10,FAR)+line(A2,toe(A2,o.a2),7,FAR)
     +line(P,S,18,W)+line(S,hd,8,W)+dot(hd,10,W)
     +(has('back')?z(side(P,S,-5,.2,.95),7):'')+(has('chest')?z(side(P,S,5.5,.62,.92),7):'')+(has('abs')?z(side(P,S,5.5,.08,.55),7):'')
     +line(P,K,13,W)+line(K,A,10,W)+line(A,toe(A,o.a),7,W)
     +(has('quads')?z(side(P,K,3,.15,.85),6.5):'')+(has('hams')?z(side(P,K,-3,.2,.85),6.5):'')+(has('calves')?z(side(K,A,-2.5,.12,.5),5.5):'')+(has('inner')?z(side(P,K,0,.15,.7),6):'')+(has('glutes')?dot([P[0]-v[1]*-6+v[0]*3,P[1]-v[0]*6+v[1]*3],7,Y):'')
     +arm(S,E,H)+(has('bis')?z(side(S,E,1.2,.2,.9),5.5):'')+(has('tris')?z(side(S,E,-1.2,.2,.9),5.5):'')+(has('delts')?dot(S,6.5,Y):'')+(has('fore')?z(side(E,H,0,.1,.7),5.5):'')+dot(H,4.5,W)}
  return`<g stroke-linecap="round"><line x1="6" x2="194" y1="180" y2="180" stroke="${G}" stroke-width="2" opacity=".5"/>${props(m,J,t,false)}${b}${props(m,J,t,true)}</g>`};
self.moveSvg=(n,t,s)=>`<svg viewBox="${(MOVES[n].z?[MOVES[n].z[0],MOVES[n].z[1],MOVES[n].z[2],MOVES[n].z[2]]:[-5,-15,205,205]).join(' ')}" width="${s}" height="${s}" aria-hidden="true">${drawMove(n,t)}</svg>`;
self.moveOf=n=>{n=n.trim().toLowerCase();return Object.keys(MOVES).find(k=>k.toLowerCase()===n)};
}
