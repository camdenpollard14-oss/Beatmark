/* How each exercise in moves.js is staged for the 3D figure. p: changes to its keyframes. k: other values, one per keyframe.
   hw hands' distance from the middle, sw feet's, gr grip (over, under, in), el way the elbows point [out, towards head, forward],
   kn way the knees point, view camera turn, x equipment (see gear() in figure.js; y counts down, as in moves.js). */
{
const legs=(xs,y,s=11)=>xs.map(a=>['t',[a,y],[a,178],1.6,s]);
const bench=[['box',40,136,84,6,14],...legs([50,112],141,9)],lie={h:[112,125],F:[150,172],n:0},floor={F:[100,172]};
const seat=(y=139)=>[['box',84,y,32,6,15],['box',79,86,5,52,13],['t',[100,y+5],[100,178],2.4],['box',84,176,34,3,15]];
const sit={y:128,F:[15,172]};
const bikeF=c=>[['t',c,[72,104],2],['t',c,[128,92],2],['box',58,103,26,4,6],['crank',c]];
const run={p:[{h:[98,101]},{h:[98,103]},{h:[98,101]},{h:[98,103]}],hw:17,sw:5,gr:'in',out:3,el:[.25,-.2,-1]};
const stroll={hw:20,sw:6,gr:'in',out:5,open:1,view:-52,el:[.12,-.9,-.6]},swingA=(f,u=0)=>[[82,108,121,104],[99,111,103,111],[121,104,82,108],[103,111,99,111]].map(([a,b,c,d])=>({H:[a+f,b-u],H2:[c+f,d-u]}));
const plankK={flat:1,open:1,view:-46,pitch:4,point:0,sw:7};
self.X3={
'Bench press':{view:-128,pitch:16,hw:29,sw:20,ko:.3,el:[1,-.55,-.8],p:[{...lie,H:[77,78]},{...lie,H:[86,106]}],x:[...bench,['bar']]},
'Dumbbell bench press':{view:-128,pitch:16,sw:20,ko:.3,el:[1,-.5,-.8],k:{hw:[17,32]},p:[{...lie,H:[77,78]},{...lie,H:[85,107]}],x:[...bench,['db']]},
'Incline bench press':{view:-50,pitch:12,hw:28,sw:20,ko:.3,el:[1,-.7,-.6],p:[{F:[146,172],H:[82,53]},{F:[146,172],H:[92,86]}],x:[['pad',[97,141],[46,90],14],['box',98,142,28,6,14],...legs([68],116,9),...legs([118],147,9),['bar']]},
'Back squat':{view:-42,sw:16,out:18,ko:.5,hc:[29,53,-8.5],el:[.3,-1,-.5],p:[{h:[97,101],t:6,r:0,n:-4},{h:[72,136],t:40,r:0,n:-22}],x:[['bar','T']]},
'Front squat':{view:-42,sw:16,out:18,ko:.5,hc:[18,50,11],el:[.35,-.1,1],p:[{h:[98,101],t:1,r:0},{h:[80,140],t:18,r:0,n:-8}],x:[['bar','R']]},
'Deadlift':{st:0,view:-128,pitch:13,hw:23,sw:10,ko:.3,p:[{h:[70,133],t:60,F:[96,172],H:[104,164]},{h:[97,100],t:0,F:[96,172],H:[108,111]}],x:[['bar']]},
'Romanian deadlift':{view:-128,pitch:13,hw:23,sw:10,p:[{h:[98,100],F:[98,172],H:[109,111]},{h:[74,104],t:76,F:[98,172],H:[106,143]}],x:[['bar']]},
'Barbell row':{view:-118,pitch:14,hw:25,sw:12,el:[.45,-.1,-1],p:[{H:[110,142]},{H:[100,112]}],x:[['bar']]},
'Dumbbell row':{view:-118,pitch:14,open:2,flat2:1,sw:12,hw:19,hw2:14,gr:'in',gr2:'over',kn2:[0,-1,.6],el:[.2,-.2,-1],p:[{F:[74,172],F2:[62,143],a2:88,H:[112,144],H2:[118,149]},{F:[74,172],F2:[62,143],a2:88,H:[94,113],H2:[118,149]}],x:[['box',50,149,90,6,13,'pad',12],['t',[60,154],[60,178],1.6],['t',[128,154],[128,178],1.6],['db','H']]},
'Overhead press':{view:-32,sw:0,p:[{H:[25,60]},{H:[26,14]}],k:{hz:[17,7],n:[-6,0]},el:[.5,-1,.35],x:[['bar']]},
'Dumbbell shoulder press':{view:-32,fz:38,p:[{...sit,H:[38,80]},{...sit,H:[21,44]}],k:{hz:[4,1]},el:[1,-1,0],x:[...seat(),['db']]},
'Hip thrust':{view:-62,sw:13,hat:['L',25],el:[.6,-.4,-.8],p:[{h:[101,149],t:-50,F:[142,172],n:24},{h:[109,127],t:-88,F:[142,172],n:30}],x:[['box',38,138,46,42,34],['bar','L',11]]},
'Leg press':{view:-52,kn:[.3,1,-.5],sw:12,hw:25,gr:'in',el:[.4,-.4,-1],p:[{F:[108,104],H:[86,150]},{F:[130,95],H:[86,150]}],x:[['pad',[72,154],[34,105],14],['box',72,154,26,6,14],['t',[84,158],[84,178],2.4,10],['t',[40,112],[40,178],2,10],['t',[86,152],[96,146],1.4,25],['sled'],['t',[96,172],[160,66],1.6,28]]},
'Leg extension':{view:-52,sw:9,hw:19,gr:'in',el:[.3,-.4,-1],p:[{h:[78,122],F:[114,158],H:[82,136]},{h:[78,122],F:[150,125],a:-48,H:[82,136]}],x:[['box',64,133,46,6,15],['pad',[66,128],[56,72],14],['t',[86,138],[86,178],2.6],['box',66,175,44,4,16],['x','sf',18,3.6,'pad'],['fn',({J,tube})=>[tube([22,58,14],[22,J.sf[1],J.sf[2]],1.6),tube([22,J.sf[1],J.sf[2]],[-18,J.sf[1],J.sf[2]],1.2)]]]},
'Leg curl':{view:-118,pitch:16,sw:9,hw:16,el:[1,0,-.2],p:[{F:[31,118],H:[154,150]},{F:[72,80],a:205,H:[154,150],k:1}],x:[['box',62,128,100,6,15],['t',[84,133],[84,178],2.4],['t',[146,133],[146,178],2.4],['x','sb',18,3.6,'pad'],['grip'],['fn',({J,tube})=>[tube([21,62,-32],[21,J.sb[1],J.sb[2]],1.6),tube([21,J.sb[1],J.sb[2]],[-18,J.sb[1],J.sb[2]],1.2)]]]},
'Calf raise':{view:-128,hw:21,sw:8,gr:'in',toe:20,p:[{h:[93,93],F:[90,166],a:-14,H:[95,104]},{h:[97,83],F:[96,156],a:42,H:[99,94]}],x:[['box',98,170,30,10,24,'pad'],['db']]},
'Bulgarian split squat':{view:-50,hw:21,sw:8,gr:'in',kn2:[0,-1,.5],p:[{h:[92,104],F:[110,172],F2:[44,142],H:[98,116]},{h:[82,132],F:[110,172],F2:[44,142],H:[94,142]}],x:[['box',14,148,42,6,26],...legs([22,48],153,20),['db']]},
'Lunge':{view:-48,hw:21,sw:8,gr:'in',kn2:[0,-1,.9],p:[{F:[94,172],F2:[90,172],H:[96,111]},{h:[92,132],F:[124,172],F2:[52,164],H:[95,143]}],x:[['db']]},
'Lat pulldown':{view:148,pitch:12,fz:36,ln:-10,p:[{...sit,H:[42,48]},{...sit,H:[40,84]}],k:{hz:[4,8]},el:[1,-1,-.3],x:[['box',84,139,32,6,15],['t',[100,144],[100,178],2.6],['x',[126,122],19,4,'pad'],['fn',({J,tube})=>[tube([-36,J.M[1]+3,J.M[2]],[36,J.M[1]+3,J.M[2]],1.3),...[-1,1].map(s=>tube([s*36,J.M[1]+3,J.M[2]],[s*50,J.M[1]-4,J.M[2]],1.3)),tube([0,J.M[1]+3,J.M[2]],[0,186,6],.6,'white')]]]},
'Seated cable row':{view:-122,pitch:14,hw:6,sw:9,gr:'in',el:[.35,-.3,-1],p:[{F:[130,158],H:[118,114]},{F:[130,158],H:[84,123]}],x:[['box',38,158,58,6,14],...legs([46,88],163,9),['box',139,136,5,42,20,'rub'],['fn',({J,tube})=>[tube([-6,J.M[1],J.M[2]],[0,J.M[1],J.M[2]+8],1.1),tube([6,J.M[1],J.M[2]],[0,J.M[1],J.M[2]+8],1.1),tube([0,J.M[1],J.M[2]+8],[0,60,74],.6,'white')]],['grip'],['box',172,56,10,122,12]]},
'Face pull':{view:-128,sw:11,k:{hw:[7,21]},el:[1,.35,-.3],p:[{H:[118,56]},{H:[92,48]}],x:[['box',162,14,10,164,10],['cable',[162,46],'HI'],['grip']]},
'Lateral raise':{view:-24,gr:'in',p:[{H:[25,110]},{H:[65,62]}],k:{hz:[8,6]},el:[.4,-.4,-1],x:[['db']]},
'Biceps curl':{view:-38,hw:20,gr:'under',el:[.12,-1,-.7],p:[{H:[108,110]},{H:[114,70]}],x:[['curl']]},
'Hammer curl':{view:-38,hw:20,gr:'in',el:[.12,-1,-.7],p:[{H:[105,110],H2:[113,70]},{H:[113,70],H2:[105,110]}],x:[['db']]},
'Triceps pushdown':{view:-122,hw:8,el:[.2,-.3,-1],p:[{H:[117,82]},{H:[106,113]}],x:[['box',146,-4,10,182,10],['t',[150,-2],[120,-2],2],['fn',({J,tube})=>[tube([-15,J.M[1],J.M[2]],[15,J.M[1],J.M[2]],1.4),tube(J.M,[0,182,20],.6,'white')]]]},
'Skull crusher':{view:-50,pitch:16,hw:11,sw:20,ko:.3,el:[.15,.4,1],p:[{...lie,H:[70,78]},{...lie,H:[46,99]}],x:[...bench,['curl']]},
'Chest fly':{view:-24,pitch:12,fz:36,p:[{...sit,H:[60,92]},{...sit,u:1,H:[7,92]}],k:{hz:[16,42]},gr:[0,1,0],el:[1,-.5,-.5],x:[...seat(),['grip'],['fn',({J,tube})=>['H','I'].flatMap(k=>{const c=J[k],p=[Math.sign(c[0])*24,150,-16];return[tube([c[0],c[1]+7,c[2]],[c[0],138,c[2]],1.4),tube([c[0],138,c[2]],[p[0],138,p[2]],1.8)]})],['box',72,40,8,138,26]]},
'Shrug':{view:152,p:[{H:[24,111]},{H:[24,104]}],k:{hz:[10,10]},el:[.3,-.2,-1],x:[['bar']]},
'Power clean':{st:4/6,view:-44,hw:24,sw:11,ko:.35,k:{el:[[.5,-.2,-1],[.7,0,-.8],[1,.2,-.2],[.6,-1,.3],[1,-.8,.3],[1,-.4,-.4]]},p:[{h:[70,133],t:60,F:[98,172],H:[104,164]},{h:[90,106],t:22,F:[98,172],H:[107,122]},{F:[100,162],a:36,H:[109,76]},{H:[108,83]},{H:[112,64]},{H:[108,111]}],x:[['bar']]},
'Kettlebell swing':{view:-122,hw:3,sw:17,out:15,ko:.3,el:[.4,-.2,-1],p:[{H:[88,137]},{H:[143,64]}],x:[['kb']]},
'Pull-up':{view:150,k:{z:[0,-9]},ln:8,fz:-18,el:[1,-1,-.2],p:[{y:97,H:[34,4],F:[7,160],a:45},{y:64,H:[34,4],F:[7,127],a:45}],x:[['rail']]},
'Chin-up':{view:-32,k:{z:[0,-10]},ln:6,fz:-18,gr:'under',el:[.3,-1,.6],p:[{y:97,H:[14,4],F:[7,160],a:45},{y:65,H:[14,4],F:[7,128],a:45}],x:[['rail']]},
'Push-up':{...plankK,hw:25,el:[.75,-.8,-.5],p:[{h:[92,145],t:74,F:[22,165],H:[130,180]},{h:[91,161],t:87,F:[22,165],H:[130,180]}]},
'Dip':{view:-46,hw:21,sw:6,gr:'in',el:[.3,0,-1],p:[{h:[98,102],H:[102,110],F:[80,166]},{h:[92,128],H:[102,110],F:[62,176],a:75}],k:{},up:16,x:[['t',[66,96],[142,96],1.7,21],['t',[76,96],[76,178],2,21],['t',[132,96],[132,178],2,21]]},
'Sit-up':{view:-56,kn:[.12,1,.35],pitch:14,open:1,sw:9,hc:[13,64,3],el:[1,.1,.1],gr:[0,-1,0],p:[{h:[92,167],r:0},{h:[92,167],t:12,r:0,n:14}],x:[]},
'Hanging leg raise':{view:-50,hw:20,sw:5,up:8,k:{pt:[0,-18]},el:[1,-.4,.3],p:[{h:[98,97],F:[98,170],H:[100,4]},{h:[95,97],F:[166,96],a:-30,H:[100,4]}],x:[['rail']]},
'Burpee':{st:.05,open:1,hw:19,sw:9,el:[.6,-.5,-.8],toe:12,k:{flat:[0,1,1,1,1,1,0,0,0]},q:[{h:[98,100],t:0,F:[98,172],H:[104,110]},{h:[78,140],t:62,F:[92,166],a:30,H:[122,180]},{h:[86,145],t:74,F:[16,165],a:88,H:[124,180]},{h:[85,161],t:87,F:[16,165],a:88,H:[124,180]},{h:[86,145],t:74,F:[16,165],a:88,H:[124,180]},{h:[78,140],t:62,F:[92,166],a:30,H:[122,180]},{h:[96,104],t:10,F:[98,170],H:[138,76]},{h:[98,84],t:0,F:[98,156],a:55,H:[108,-6]},{h:[97,102],t:4,F:[98,172],H:[138,74]}]},
'Box jump':{st:2/6,open:1,hw:19,gr:'in',sw:9,el:[.5,-.4,-1],p:[{H:[60,111]},{H:[42,122]},{H:[108,72]},{},{H:[130,72]},{}],x:[['box',106,142,54,38,30,'wood']]},
'Run':run,'Sprint':run,
'Treadmill':{...run,up:9,x:[['box',42,171,122,9,21,'pad'],['t',[156,172],[162,84],2,21],['box',154,78,16,8,23,'rub'],['t',[160,100],[134,102],1.6,21]]},
'Walk':{...stroll,p:swingA(0)},
'Hike':{...stroll,p:swingA(6),x:[['fn',({J,box,V})=>[box(V(J.BK,J.C[1],-2),[12,17,7],'plate',.1,J.C[1]),box(V(J.BK,J.C[1],17),[12.5,3.5,8],'rub',.1,J.C[1])]]]},
'Incline walk':{...stroll,up:16,p:swingA(6,3),x:[['pad',[38,180],[166,154.5],21,3.5],['t',[156,160],[164,60],2,21],['box',156,54,14,8,23,'rub'],['t',[163,78],[138,84],1.6,21]]},
'Exercise bike':{hw:14,sw:8,view:-52,el:[.4,-.3,-1],x:[...bikeF([100,154]),['wheel',[140,152],20,1,0,'steel','rub'],['t',[100,154],[140,152],2],['t',[40,177],[166,177],2.2],['t',[100,154],[84,177],2.2],['t',[140,152],[150,177],2],['t',[100,154],[76,106],2.2],['x',[126,88],17,1.6,'rub'],['t',[128,92],[126,88],1.8]]},
'Air bike':{hw:17,sw:8,view:-52,gr:[0,1,.2],el:[.4,-.3,-1],x:[...bikeF([100,154]),['wheel',[146,148],28,1,0,'steel','rub'],['t',[100,154],[146,148],2],['t',[40,177],[170,177],2.2],['t',[100,154],[84,177],2.2],['t',[146,148],[156,177],2],['grip'],['fn',({J,tube})=>['H','I'].map(k=>tube([J[k][0],J[k][1]+6,J[k][2]],[J[k][0]*.8,32,38],1.5))]]},
'Ski erg':{view:-120,q:[{h:[86,99],t:4,F:[90,172],H:[114,14]},{h:[80,105],t:20,F:[90,172],H:[130,72]},{h:[68,116],t:46,F:[90,172],H:[96,126],n:-18},{h:[80,105],t:20,F:[90,172],H:[130,72]}],hw:10,sw:11,gr:'in',el:[.9,-.3,-.2],x:[['box',158,4,8,174,8],['box',140,176,40,3,22],['box',150,2,16,28,14,'rub'],['cable',[150,8],'H',-8],['cable',[150,8],'I',8],['grip']]},
'Stair climber':{view:-120,hw:20,sw:8,el:[.4,-.4,-1],x:[['treads'],['t',[62,177],[166,177],2.2,20],['t',[150,177],[138,70],2,20],['t',[140,78],[112,78],1.6,20],['box',134,58,14,12,20,'rub'],['fn',({J,tube})=>['A','B'].map(k=>tube([J[k][0]*1.4,J[k][1]-9,J[k][2]+14],[J[k][0]*1.4,34,50],1.5))]]},
'Jumping jacks':{st:.25,open:1,gr:'in',view:-20,el:[.6,-.4,-.5],p:[{H:[25,110]},{H:[66,62]},{H:[22,15]},{H:[66,62]}],k:{hz:[4,3,2,3]}},
'High knees':{...run,p:null,sw:8,view:-48},
'Mountain climber':{...plankK,hw:20,p:[{h:[92,142],t:75,F:[22,165],F2:[86,160],a2:66,H:[130,180]},{h:[92,142],t:75,F:[86,160],a:66,F2:[22,165],H:[130,180]}]},
'Battle ropes':{view:-46,hw:14,sw:17,out:15,el:[.5,-.4,-1],x:[['whips']]},
'Shadow boxing':{view:-60,hw:9,sw:13,out:16,k:{tw:[14,-16]},el:[.35,-1,-.3],p:[{H:[139,60],H2:[107,62]},{H:[110,62],H2:[141,60]}],x:[['glove']]},
'Cycle':{hw:17,sw:7,view:-54,gr:'in',el:[.4,-.4,-1],x:[...bikeF([104,152]),['wheel',[152,152],26,1,0,'rub'],['wheel',[52,152],26,1,0,'rub'],['t',[104,152],[52,152],1.4],['t',[74,108],[52,152],1.2],['t',[78,114],[130,104],1.8],['t',[128,92],[130,104],1.8],['t',[130,104],[152,152],1.6],['x',[130,91],17,1.3],['t',[130,91],[140,92],1.4,17]]},
'Row erg':{view:-52,pitch:12,kn:[.12,1,.35],hw:9,sw:8,el:[.35,-.3,-1],p:[{h:[88,146],t:28,H:[151,116]},{H:[110,118]},{t:-20,H:[75,124]},{H:[110,118]}],x:[['t',[24,163],[156,162],2.4],['t',[30,166],[30,178],2],['fn',({J,box,tube})=>[box([0,J.P[1]-11.5,J.P[2]],[13,3,11],'pad'),tube([-16,J.M[1],J.M[2]],[16,J.M[1],J.M[2]],1.4),tube(J.M,[0,56,56],.6,'white')]],['pad',[136,164],[150,146],16,1.5,'rub'],['wheel',[168,146],22,1,0,'steel','rub'],['t',[168,146],[168,178],2,8]]},
'Swim':{uk:1,view:-62,pitch:17,open:1,float:1,sw:5,hw:18,el:[1,.1,-.9],x:[['water',72]]},
'Elliptical':{view:-52,hw:19,sw:8,gr:[0,1,.2],el:[.4,-.4,-1],x:[['treads'],['wheel',[158,152],22,1,0,'steel','rub'],['t',[36,177],[182,177],2.2],['t',[158,152],[158,177],2.4],['grip'],['fn',({J,tube})=>['H','I'].map(k=>tube([J[k][0],J[k][1]+7,J[k][2]],[J[k][0],38,42],1.5))],['fn',({J,tube})=>['A','B'].map(k=>tube([J[k][0],J[k][1]-9.5,J[k][2]+16],[J[k][0],30,56],1.6))]]},
'Plank':{view:-66,pitch:3,sw:7,hw:13,flat:1,gr:[0,1,0],el:[.1,0,1],p:[{h:[86,157],t:86,F:[14,165],H:[145,178]},{h:[86,156],t:86.8,F:[14,165],H:[145,178]}]},
'Side plank':{view:-78,pitch:8,spin:-90,fb:1,sw:0,sw0:1,hw:3,hw2:-19,flat2:1,fd2:[-1,0,0],gr2:[0,1,0],el:[.2,0,-1],el2:[1,0,0],p:[{h:[101,150],t:76,F:[29,157],F2:[29,169],H:[93,131],H2:[138,178]},{h:[101,151.5],t:75,F:[29,157],F2:[29,169],H:[93,132.5],H2:[138,178]}]},
'Dead hang':{view:152,fz:-6,el:[1,-1,0],p:[{y:97,H:[23,4],F:[7,165],a:30},{y:98,H:[23,4],F:[9,166],a:30}],x:[['rail']]},
'Wall sit':{view:-50,hw:11,sw:10,open:1,flat:1,fd:[0,-.1,1],p:[{F:[107,172],H:[92,126]},{F:[107,172],H:[92,126]}],x:[['box',44,20,13,158,40,'wood']]},
'Skipping':{view:-32,gr:[-1,0,0],p:[{H:[33,103]},{H:[33,103]}],k:{hz:[12,12]},el:[.4,-1,-.8],x:[['grip'],['rope']]}
};
/* ---- the second set, many built from the ones above ---- */
const as=(n,b,o={},pp=[])=>X3[n]={...X3[b],...o,p:(o.q?null:(X3[b].p||[]).map((q,i)=>({...q,...pp[i]})))},swap=(b,...a)=>[...X3[b].x.filter(p=>!/^(bar|curl|db|fn)$/.test(p[0])),...a];
const seatM=[['box',66,139,38,6,15],['box',63,84,6,54,14],['t',[84,145],[84,178],2.6],['box',62,176,50,3,16],['box',44,22,10,156,14]];
const lever=(z,y,o=36)=>['fn',({J,tube})=>['H','I'].flatMap(k=>{const c=J[k],s=Math.sign(c[0]);return[tube([c[0]-s*5,c[1],c[2]],[s*o,c[1],c[2]],1.5),tube([s*o,c[1],c[2]],[s*o,y,z],1.7)]})];
const tower=(x,s=1)=>['box',x,14,10,164,10,'pad'];
const quad={open:1,hw:15,sw:9,view:-58,pitch:6,el:[.4,-.6,-.6]};
const dn=[0,-1,.5],fwd=[0,.3,1],rear=[0,-1,.9];
as('Close-grip bench press','Bench press',{hw:11,el:[.4,-.9,-.5]});
X3['Decline bench press']={view:-128,pitch:16,hw:27,sw:10,el:[1,-.5,-.7],x:[['pad',[119,127],[50,145],14],...legs([68],148,9),...legs([108],136,9),['x',[146,152],17,3.6,'pad'],['t',[120,132],[146,156],1.8],['t',[146,156],[146,178],2],['bar']]};
as('Incline dumbbell press','Incline bench press',{k:{hw:[17,31]},x:swap('Incline bench press',['db'])});
X3['Machine chest press']={view:-50,sw:13,k:{hw:[27,20]},el:[1,-.4,-.7],x:[...seatM,lever(-38,150)]};
X3['Machine shoulder press']={view:-46,sw:13,k:{hw:[27,22]},el:[1,-1,.1],x:[...seatM,lever(-44,96)]};
X3['Dumbbell fly']={view:-128,pitch:18,sw:20,ko:.3,gr:[0,0,-1],k:{hw:[8,56]},el:[.8,-.3,-1],x:[...bench,['db']]};
X3['Cable crossover']={view:-18,ln:14,sw:0,k:{hz:[-2,34]},el:[1,.1,-.6],x:[['grip'],['fn',({J,tube,box})=>[-1,1].flatMap(s=>[box([s*82,82,-14],[5,82,5]),box([s*82,1.5,-14],[9,1.5,16]),tube([s*78,158,-14],J[s<0?'H':'I'],.55,'white',.2)])]]};
as('Arnold press','Dumbbell shoulder press',{k:{hz:[19,1],gr:[[1,0,-.6],[-1,0,-.6]]},el:[.8,-1,.2]},[{H:[13,80]},{}]);
as('Push press','Overhead press',{p:null,k:{hz:[17,17,7],n:[-6,-6,0]}});X3['Push press'].p=null;
X3['Front raise']={view:-38,hw:17,el:[.5,-.2,-1],x:[['db']]};
X3['Rear delt fly']={view:-138,pitch:14,sw:11,gr:[0,0,1],k:{hw:[8,58]},el:[.5,0,-1],x:[['db']]};
X3['Reverse pec deck']={view:150,pitch:12,fz:36,gr:[0,1,0],k:{hz:[42,4]},el:[1,-.2,-.5],x:[['box',84,139,32,6,15],['t',[100,144],[100,178],2.6],['box',112,88,6,44,11],['box',148,40,10,138,20],['t',[118,108],[150,108],2.4],['grip'],['fn',({J,tube})=>['H','I'].flatMap(k=>{const c=J[k],s=Math.sign(c[0]);return[tube([c[0],c[1]+7,c[2]],[c[0],140,c[2]],1.4),tube([c[0],140,c[2]],[s*18,140,54],1.8)]})]]};
X3['Cable lateral raise']={view:-24,gr:[0,0,1],k:{hz:[14,6]},hz2:2,el:[.4,-.4,-1],el2:[1,.2,-.6],x:[['grip'],['fn',({J,tube,box})=>[box([54,82,2],[5,82,5]),box([54,1.5,2],[9,1.5,16]),tube([49,8,2],J.H,.55,'white',.2)]]]};
X3['Cable lateral raise'].x[0]=['fn',({J,tube,V})=>[tube(V(J.H,J.Hg,-6),V(J.H,J.Hg,6),1.6,'rub')]];
X3['Upright row']={view:-30,k:{hz:[10,17]},el:[1,.8,0],x:[['curl']]};
as('T-bar row','Barbell row',{hw:6,gr:'in',x:[['grip'],['fn',({J,tube,plate})=>{const m=J.M,a=[0,4,-62],d=[0,m[1]-4,m[2]+62],e=[0,m[1]+d[1]*.22,m[2]+d[2]*.22];return[tube(a,e,1.5),plate([0,m[1]+d[1]*.15,m[2]+d[2]*.15],d,15,2.4)]}]]});
X3['Chest-supported row']={view:-122,pitch:14,hw:20,sw:10,gr:'in',kn:[.1,-.3,1],el:[.35,-.2,-1],x:[['pad',[86,136],[126,103],13],['t',[104,122],[104,178],2.4],['t',[92,133],[80,178],2.2],['box',76,175,50,4,16],['db']]};
X3['Machine row']={view:-122,pitch:12,hw:15,sw:14,gr:'in',el:[.35,-.3,-1],x:[['box',62,141,36,6,14],['t',[80,147],[80,178],2.6],['box',92,84,6,34,10],['t',[95,118],[95,178],2.2],['box',146,40,10,138,14],['grip'],['fn',({J,tube})=>['H','I'].map(k=>tube([J[k][0],J[k][1],J[k][2]],[J[k][0],50,50],1.6))]]};
as('Close-grip pulldown','Lat pulldown',{gr:'in',k:{hz:[14,17]},el:[.6,-1,-.6],x:[...X3['Lat pulldown'].x.filter(p=>p[0]!=='fn'),['grip'],['fn',({J,tube})=>[tube(J.H,[0,J.M[1]+9,J.M[2]],1.1),tube(J.I,[0,J.M[1]+9,J.M[2]],1.1),tube([0,J.M[1]+9,J.M[2]],[0,186,14],.6,'white')]]]},[{H:[6,48]},{H:[6,92]}]);
X3['Straight-arm pulldown']={view:-122,hw:14,sw:10,el:[.6,0,-1],x:[['box',158,-4,10,182,10],['t',[160,-2],[142,-2],2],['fn',({J,tube})=>[tube([-20,J.M[1],J.M[2]],[20,J.M[1],J.M[2]],1.4),tube(J.M,[0,182,42],.6,'white')]]]};
X3['Dumbbell pullover']={view:-60,pitch:16,hw:3,sw:18,ko:.3,el:[1,.3,.4],x:[...bench,['odb']]};
as('Rack pull','Deadlift',{x:[['bar'],['box',98,129,20,49,5,'pad',-40],['box',98,129,20,49,5,'pad',40]]},[{h:[84,107],t:34,H:[106,128]},{}]);
as('Sumo deadlift','Deadlift',{view:-138,sw:28,out:38,ko:1,hw:11},[{h:[82,136],t:54,H:[107,163]},{h:[97,102],H:[108,113]}]);
as('Trap bar deadlift','Deadlift',{view:-46,gr:'in',hw:24,x:[['fn',({J,tube,plate})=>{const[,y,z]=J.M,o=[];for(const s of[-1,1]){o.push(tube([s*24,y,z-12],[s*24,y,z+12],1.3),tube([s*24,y,z+12],[s*20,y,z+30],1.3),tube([s*24,y,z-12],[s*20,y,z-30],1.3),tube([s*20,y,z+30],[s*42,y,z],1.3),tube([s*20,y,z-30],[s*42,y,z],1.3),tube([s*42,y,z],[s*62,y,z],1.4),plate([s*52,y,z],[1,0,0],15,2.4),plate([s*56,y,z],[1,0,0],11,1.5,'rub'))}o.push(tube([-20,y,z+30],[20,y,z+30],1.3),tube([-20,y,z-30],[20,y,z-30],1.3));return o}]]},[{h:[80,132],t:48,H:[104,160]},{h:[99,100],H:[100,111]}]);
X3['Good morning']={view:-128,pitch:13,sw:12,hc:[29,53,-8.5],el:[.3,-1,-.5],x:[['bar','T']]};
as('Dumbbell curl','Biceps curl',{x:[['db']]});
as('Reverse curl','Biceps curl',{gr:'over'});
as('Cable curl','Biceps curl',{view:-52,hw:14,x:[['fn',({J,tube})=>[tube([-22,J.M[1],J.M[2]],[22,J.M[1],J.M[2]],1.4),tube(J.M,[0,8,52],.6,'white')]],['box',150,14,10,164,10]]});
X3['Preacher curl']={view:-48,hw:14,sw:15,gr:'under',el:[.1,-.8,.6],x:[['pad',[97,103],[121,133],20],['t',[108,122],[108,178],2.6],['box',60,139,32,6,14],['t',[76,145],[76,178],2.4],['box',62,175,58,4,16],['curl']]};
as('Incline dumbbell curl','Incline bench press',{hw:21,gr:'under',el:[.2,-.4,-1],p:null,x:swap('Incline bench press',['db'])});X3['Incline dumbbell curl'].p=null;
X3['Concentration curl']={view:-38,hw:5,hw2:23,sw:24,out:18,ko:.5,gr:'under',gr2:'over',el:[.35,-1,.1],el2:[1,-.2,-.4],x:[['box',52,141,44,6,24],...legs([60,88],146,18),['db','H']]};
as('Rope pushdown','Triceps pushdown',{gr:'in',k:{hw:[5,12]},x:[['box',146,-4,10,182,10],['t',[150,-2],[120,-2],2],['fn',({J,tube,V})=>{const k=V(J.M,[0,16,2]);return[tube(k,V(J.H,[0,-5,0]),1.2,'rub'),tube(k,V(J.I,[0,-5,0]),1.2,'rub'),tube(k,[0,182,20],.6,'white')]}]]});
X3['Overhead triceps extension']={view:-122,hw:3,sw:10,el:[.35,1,.5],x:[['odb']]};
as('Triceps kickback','Dumbbell row',{p:null,el:[.1,-.5,-1]});X3['Triceps kickback'].p=null;
X3['Wrist curl']={view:-44,hw:10,sw:11,gr:'under',k:{hd:[[0,-.3,-.75],[0,.6,.9]]},el:[.15,-1,-.2],x:[['box',50,141,44,6,20],...legs([58,86],146,15),['curl']]};
as('Goblet squat','Front squat',{hc:[5,40,21],gr:[0,1,0],el:[.35,-1,.1],x:[['odb',1]]});
X3['Hack squat']={view:-52,sw:14,out:14,ko:.4,hc:[21,51,9],gr:'in',el:[.6,-1,.1],x:[['pad',[120,178],[148,160],22,2.5,'rub'],['t',[126,178],[62,18],1.8,26],['fn',({J,box,tube,V})=>{const c=V(J.BK,J.C[2],3);return[box(c,[15,30,3],'pad',.1,J.C[1]),tube(V(c,[-26,0,0]),V(c,[26,0,0]),1.6),...[-1,1].map(s=>tube([s*33,c[1],c[2]],[s*26,c[1],c[2]],1.4))]}],['fn',({J,plate,V})=>[-1,1].map(s=>plate([s*32,J.BK[1],J.BK[2]],[1,0,0],13,3))]]};
as('Smith machine squat','Back squat',{p:null,sw:14,x:[['bar','T'],['t',[87,4],[87,178],1.8,44],['box',70,175,34,4,48],['t',[87,6],[88,6],.1]]});X3['Smith machine squat'].p=null;
X3['Smith machine squat'].x.pop();X3['Smith machine squat'].x.push(['x',[87,5],46,1.8]);
X3['Reverse lunge']={view:-48,hw:21,sw:8,gr:'in',kn:fwd,kn2:rear,x:[['db']]};
X3['Walking lunge']={view:-48,hw:21,sw:8,gr:'in',st:.25,k:{kn:[fwd,fwd,fwd,rear],kn2:[fwd,rear,fwd,fwd]},x:[['db']]};
X3['Step-up']={view:-46,hw:21,sw:8,gr:'in',x:[['box',112,148,46,30,26,'wood'],['db']]};
as('Seated leg curl','Leg extension',{p:null,x:[...X3['Leg extension'].x.filter(p=>p[0]!=='x'&&p[0]!=='fn'),['x','sb',18,3.6,'pad'],['x',[106,108],18,3.4,'pad'],['fn',({J,tube})=>[tube([22,58,14],[22,J.sb[1],J.sb[2]],1.6),tube([22,J.sb[1],J.sb[2]],[-18,J.sb[1],J.sb[2]],1.2)]]]});X3['Seated leg curl'].p=null;
X3['Seated calf raise']={view:-122,toe:20,hw:13,sw:10,x:[['box',54,139,36,6,14],['t',[72,145],[72,178],2.4],['box',113,170,24,8,20],['fn',({J,box,tube})=>{const k=J.K;return[box([0,k[1]+12,k[2]-1],[19,3,6],'pad'),tube([0,k[1]+12,k[2]+5],[0,k[1]+6,k[2]+42],1.8),tube([-16,k[1]+6,k[2]+34],[16,k[1]+6,k[2]+34],1.4)]}],['fn',({J,plate})=>[-1,1].map(s=>plate([s*12,J.K[1]+7,J.K[2]+34],[1,0,0],11,2.6))]]};
const hipM=s=>({view:-20,pitch:14,fz:37,hz:4,gr:[0,0,1],el:[.5,-.3,-1],k:{ko:s>0?[.05,1.5]:[1.5,.05]},x:[...seat(),['fn',({J,box})=>['K','K2'].map(k=>box([J[k][0]+Math.sign(J[k][0])*s*9.5,J[k][1]-1,J[k][2]-4],[2.4,8,9],'rub'))],['fn',({J,tube})=>['K','K2'].map(k=>{const x=J[k][0]+Math.sign(J[k][0])*s*11;return tube([x,J[k][1]-6,J[k][2]-4],[Math.sign(x)*6,18,6],1.6)})]]});
X3['Hip abduction']=hipM(1);X3['Hip adduction']=hipM(-1);
X3['Cable kickback']={view:-122,hw:9,sw:8,gr:[0,1,0],el:[.5,-.6,-.6],kn:[0,.1,1],x:[['box',138,14,10,164,12],['t',[128,60],[128,112],1.4,9],['t',[128,86],[140,86],1.2,9],['fn',({J,tube})=>[tube(J.A,[0,8,40],.55,'white')]]]};
X3['Single-leg Romanian deadlift']={view:-122,hw:16,sw:6,gr:'in',kn2:[0,.2,1],kn:[0,-1,.4],x:[['db']]};
as('Dumbbell Romanian deadlift','Romanian deadlift',{hw:18,x:[['db']]});
X3['Cable pull-through']={view:-62,hw:4,sw:17,out:15,ko:.3,gr:'in',el:[.5,0,-1],x:[['box',18,14,10,164,10],['cable',[28,168],'M'],['grip']]};
X3.Thruster={view:-44,hw:25,sw:16,out:18,ko:.5,st:.5,el:[.55,-1,.6],x:[['bar']]};
as('Clean and jerk','Power clean',{st:6/9,p:null,k:{el:[[.5,-.2,-1],[.7,0,-.8],[1,.2,-.2],[.6,-1,.3],[1,-1,.4],[1,-1,.4],[.7,-1,.4],[1,-1,.4],[1,-.4,-.4]]}});X3['Clean and jerk'].p=null;
as("Farmer's walk",'Walk',{open:0,hw:22,x:[['db']]},[0,1,2,3].map(()=>({H:[99,111],H2:[99,111]})));
X3['Cable crunch']={view:-58,kn:[0,-1,.5],sw:8,hc:[8,62,14],gr:[0,1,0],el:[.6,-1,.4],x:[['box',156,14,10,164,10],['fn',({J,tube})=>[tube(J.H,[0,174,58],.55,'white'),tube(J.I,[0,174,58],.55,'white')]],['grip']]};
X3['Bodyweight squat']={view:-42,open:1,hw:16,sw:16,out:18,ko:.5,el:[.6,-.6,-.6]};X3['Jump squat']={...X3['Bodyweight squat'],st:.5};
const flr={open:1,flat:1,hw:23,sw:9,view:-60,pitch:12,el:[.7,0,-.7]};
X3['Glute bridge']={...flr,kn:[.1,1,.35]};X3['Single-leg glute bridge']={...flr,kn:[.1,1,.35]};
X3.Crunch={...X3['Sit-up'],p:null,k:{pt:[0,-26]}};
X3['Leg raise']={...flr,point:1};X3['Flutter kicks']={...flr,point:1,sw:6};
X3['Bicycle crunch']={...X3['Sit-up'],p:null,sw:8,k:{tw:[24,-24],pt:[-20,-20]}};
X3['V-up']={view:-60,pitch:10,open:1,hw:14,sw:5,gr:'in',st:.5,el:[.6,.2,-.4]};
X3['Russian twist']={view:-46,pitch:14,sw:9,kn:[.12,1,.35],hc:[5,30,31],gr:'in',k:{tw:[42,-42]},el:[.8,-.6,-.2],x:[['ball']]};
X3['Dead bug']={view:-60,pitch:14,open:1,hw:16,sw:9,gr:'in',kn:[.05,1,.2],el:[.6,.1,.2],st:0};
X3['Hollow hold']={view:-62,pitch:9,open:1,hw:13,sw:5,gr:'in',el:[.5,.1,.4]};
as('Toes to bar','Hanging leg raise',{k:{pt:[0,-50]}},[{},{h:[88,97],t:-22,F:[122,29],a:-150}]);
as('Hanging knee raise','Hanging leg raise',{k:{pt:[0,-20]}},[{},{F:[124,116],a:14}]);
X3['Ab wheel rollout']={view:-56,hw:10,sw:8,kn:[0,-1,.4],el:[.4,.2,-1],x:[['fn',({J,tube})=>[['ring',J.M,[0,1,0],[7,7,7],'rub',.3],['cyl',J.M,[1,0,0],[6.6,1.8,6.6],'plate',.35],tube(V0(J.M,-16),V0(J.M,16),1.5)]]]};
function V0(a,x){return[a[0]+x,a[1],a[2]]}
as('Diamond push-up','Push-up',{hw:6,el:[.5,-1,-.4]});
X3['Incline push-up']={...plankK,view:-50,pitch:8,hw:24,el:[.75,-.8,-.5],x:[['box',112,144,46,34,34]]};
X3['Decline push-up']={...plankK,view:-54,pitch:8,hw:24,el:[.75,-.8,-.5],toe:40,x:[['box',2,152,36,26,26]]};
X3['Pike push-up']={open:1,flat:1,hw:20,sw:9,view:-58,pitch:8,el:[.6,-.6,-.7],kn:[0,.3,1]};
X3['Bench dip']={open:1,flat:1,hw:18,sw:8,view:-48,pitch:12,el:[.2,0,-1],x:[['box',50,142,42,6,32],...legs([58,84],147,26)]};
X3['Inverted row']={view:-58,pitch:14,hw:24,sw:8,el:[1,-.6,-.7],x:[['fn',({J,tube,box})=>[tube([-46,J.M[1],J.M[2]],[46,J.M[1],J.M[2]],1.5),...[-46,46].flatMap(s=>[tube([s,0,J.M[2]],[s,J.M[1]+6,J.M[2]],2.4,'pad'),box([s,1.2,J.M[2]],[3,1.2,18])])]]]};
X3['Back extension']={view:-122,pitch:13,sw:8,hc:[4,41,15],open:1,gr:[0,1,0],el:[.8,-1,-.2],kn:[0,.3,1],x:[['pad',[98,131],[119,110],15],['t',[110,122],[110,178],2.4],['t',[40,176],[112,176],2.2],['x',['A',-9,14],16,3.4,'pad'],['t',[46,146],[56,176],1.6,14],['pad',[36,162],[58,178],15,1.6,'rub']]};
X3.Superman={view:-60,pitch:14,open:1,hw:17,sw:8,point:1,kn:[0,-1,0],el:[.5,.2,.2]};
X3['Bird dog']={...quad,st:.25,k:{flat:[1,1,1,0],flat2:[1,0,1,1],kn:[dn,dn,dn,dn]}};
X3['Donkey kick']={...quad,flat:1,view:-118,kn2:dn,k:{kn:[dn,[0,-1,-1]]}};
X3['Nordic curl']={view:-56,sw:8,kn:[0,-1,.4],hc:[14,40,17],open:1,gr:[0,1,0],el:[.6,-1,-.2],x:[['x',[46,159],17,3.6,'pad'],['t',[46,159],[46,178],2,17],['box',38,177,52,3,18,'rub']]};
X3['Ball slam']={view:-48,hw:8,sw:16,out:14,ko:.4,gr:'in',open:1,st:0,el:[.7,-.4,-.3],x:[['ball',9]]};
X3['Bear crawl']={...quad,flat:1,kn:[0,-.5,1],view:-48};
for(const n in X3)if(!X3[n].p)delete X3[n].p;
}
