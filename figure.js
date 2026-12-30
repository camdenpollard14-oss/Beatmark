/* Beatmark's 3D figure: poses the mesh in body.js from the keyframes in moves.js and draws it with WebGL.
   World: x to the figure's left, y up from the floor, z forward. moves.js drawings map to it as z = x-100, y = 180-y.
   Fig.draw(canvas, exercise, time, turn in degrees) paints a frame; Fig.shot(exercise, px) gives a still. Fig.ok is false where WebGL is missing. */
{
const R=Math.PI/180,V=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>V(a,b,-1),mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(...a),nm=a=>mul(a,1/(len(a)||1)),lerp=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=(v,a,b)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
// 3x3 matrices are three columns
const ap=(m,v)=>[0,1,2].map(i=>m[0][i]*v[0]+m[1][i]*v[1]+m[2][i]*v[2]),mm=(a,b)=>b.map(c=>ap(a,c)),tr=m=>[0,1,2].map(i=>[m[0][i],m[1][i],m[2][i]]);
const ax=(a,t)=>{const[x,y,z]=nm(a),c=Math.cos(t),s=Math.sin(t),C=1-c;return[[c+x*x*C,y*x*C+z*s,z*x*C-y*s],[x*y*C-z*s,c+y*y*C,z*y*C+x*s],[x*z*C+y*s,y*z*C-x*s,c+z*z*C]]};
const fr=(d,h)=>{const a=nm(d),c=nm(cr(a,h));return[a,cr(c,a),c]}; // a frame along d, with h as near as it goes
const turn=(d0,h0,d,h)=>mm(fr(d,h),tr(fr(d0,h0)));
const swing=(a,b)=>{a=nm(a);b=nm(b);const c=cr(a,b),l=len(c);return l<1e-5?ax([1,0,0],0):ax(c,Math.atan2(l,dot(a,b)))};
const part=(A,B,k)=>{const q=mm(B,tr(A)),c=cl((q[0][0]+q[1][1]+q[2][2]-1)/2,-1,1),a=Math.acos(c);if(a<1e-4)return A;let v=[q[1][2]-q[2][1],q[2][0]-q[0][2],q[0][1]-q[1][0]];if(len(v)<1e-5)v=[0,1,0];return mm(ax(v,a*k),A)};
const h=()=>BODY.heads,rx=a=>ax([1,0,0],a*R),ry=a=>ax([0,1,0],a*R);
const spin=(A,B,a,k,c)=>{const q=mm(B,tr(A)),n=nm(a),w=Math.atan2(dot(n,[q[1][2]-q[2][1],q[2][0]-q[0][2],q[0][1]-q[1][0]])/2,(q[0][0]+q[1][1]+q[2][2]-1)/2),v=((w-c+3*Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI+c;return mm(ax(n,v*k),A)};
function limb(a,b,l1,l2,pole){let d=sub(b,a),D=cl(len(d),Math.abs(l1-l2)+.5,l1+l2-.08);d=nm(d);const q=(l1*l1-l2*l2+D*D)/(2*D),H=Math.sqrt(Math.max(0,l1*l1-q*q)),p=nm(V(pole,d,-dot(pole,d)));return[V(V(a,d,q),p,H),V(a,d,D)]}
/* One frame of an exercise as {bone:[rotation, position of its head]}, plus the points props hang on. */
function solve(name,t){
  const x=X3[name]||{},m0=MOVES[name],m=x.m3??={...m0,p:(x.q||m0.p).map((q,i)=>({...q,...x.p?.[i]}))},o=poseAt(m,t),e=h(),B={},J={},f=m.v==='f',N=m.p.length;
  let fr_=o.x-Math.floor(o.x),i0=o.i;fr_=m.c?fr_:(1-Math.cos(Math.PI*cl((fr_-.08)/.84)))/2;const mixv=(a,b)=>Array.isArray(a)?lerp(a,b,fr_):a+(b-a)*fr_;
  const one=(k,d)=>{const v=x.k?.[k];if(v)return mixv(v[i0%v.length],v[(i0+1)%N%v.length]);return o[k]??x[k]??d}; // x.k holds a value per keyframe
  const P=f?[0,180-o.y+(x.up||0),one('z',0)]:[one('hx',0),180-o.h[1]+(x.up||0),o.h[0]-100];
  const T=f?one('ln',0):o.t,roll=ax([0,0,1],one('roll',0)*R),yaw=ry(one('yaw',0)),lean=a=>mm(roll,mm(yaw,mm(rx(a),ry(one('spin',0)))));
  const pt=T+one('pt',0),hc=[0,e.hipL[1],e.hipL[2]],put=(b,p,rot,from)=>{B[b]=[rot,V(from[1],ap(from[0],sub(e[b],e[p])))];return B[b]};
  const pr=lean(pt);B.pelvis=[pr,V(P,ap(pr,sub(e.pelvis,hc)))];
  put('belly','pelvis',lean((pt+T)/2),B.pelvis);const cy=mm(lean(T),ry(one('tw',0)));put('chest','belly',cy,B.belly);
  put('neck','chest',mm(cy,rx(o.n*.5)),B.chest);put('head','neck',mm(cy,rx(o.n)),B.neck);
  const up=ap(cy,[0,1,0]),fw=ap(cy,[0,0,1]);J.L=V(P,ap(pr,[0,1.5,14]));const ch=q=>V(B.chest[1],ap(cy,sub(q,e.chest)));J.T=ch([0,53.5,-10.5]);J.R=ch([0,49.5,13]);J.BK=ch([0,38,-20]);
  for(const s of[-1,1]){const S=s>0?'L':'R',n=k=>k+S,near=s<0,side=ap(cy,[s,0,0]);
    // arm
    const raw=near?o.H:o.H2,w=one(near?'hw':'hw2',one('hw',20)),z=one(near?'hz':'hz2',one('hz',0)),rel=o.r?V(B.chest[1],ap(cy,sub(e[n('uarm')],e.chest))):null;
    let H=f?[s*raw[0],180-raw[1]+(x.up||0),z+(x.z||0)]:rel?[s*w,rel[1]-raw[1],rel[2]+raw[0]]:[s*w+one('hx',0),180-raw[1]+(x.up||0),raw[0]-100];
    const hc=one('hc',null),hat=x.hat;if(hc)H=ch([s*hc[0],hc[1],hc[2]]);if(hat)H=V(J[hat[0]],[s*hat[1],0,0]);
    const grip=x.k?.gr?one('gr'):(near?x.gr:x.gr2??x.gr)??'over',flat=one(near?'flat':'flat2',one('flat',0)),fdr=(near?x.fd:x.fd2??x.fd)||[0,-.12,1],el=one(near?'el':'el2',one('el',null));
    let lift=0,E,W,Q,hd,c0,d0,u,A=null;const l1=len(sub(e[n('farm')],e[n('uarm')])),l2=len(sub(e[n('hand')],e[n('farm')]));
    for(let k=0;k<4;k++){
      const cR=mm(cy,mm(ax([0,0,1],s*(lift*20+one('shrug',o.up?o.up*2.2:0))*R),ax([0,1,0],-s*one('pro',0)*R)));
      put(n('clav'),'chest',cR,B.chest);const dR=mm(cy,mm(ax([0,0,1],s*(lift*48+(o.up||0)*1.2)*R),ax([0,1,0],-s*one('pro',0)*1.5*R)));put(n('delt'),n('clav'),dR,B[n('clav')]);
      A=V(B[n('delt')][1],ap(dR,sub(e[n('uarm')],e[n('delt')])));
      let pole;if(el)pole=V(V(mul(side,el[0]),up,el[1]),fw,el[2]);else if(f){const v=nm(sub(H,A));pole=V(mul(side,.8),up,-.9);if(H[1]>A[1]+6)pole=V(mul(side,1),up,-.5)}else pole=V(V(mul(side,.22),up,-.35),fw,-1);
      hd??=nm(sub(H,A));const th=grip==='over'?mul(side,-1):grip==='under'?side:grip==='in'?V(cr(mul(side,-s),hd),fw,.15):[grip[0]*s,grip[1],grip[2]];
      const ac=nm(V(th,hd,-dot(th,hd))),pm=mul(cr(hd,ac),s);
      const tgt=lerp(V(V(H,hd,-7.6),pm,-2.6),V(H,[0,3.5,0]),flat);
      [E,W]=limb(A,tgt,l1,l2,pole);{const fd=nm(sub(W,E)),bend=one('hd',null);hd=nm(lerp(bend?nm(V(fd,V(V(mul(side,bend[0]),up,bend[1]),fw,bend[2]))):fd,fdr,flat))}
      Q=ac;u=nm(sub(E,A));const uy=dot(u,up);lift=sm(uy,-.55,1)}
    const hp=nm(V(Q,hd,-dot(Q,hd))),r=n('uarm'),u0=sub(e[n('farm')],e[r]),f0=sub(e[n('hand')],e[n('farm')]),h0=cr(u0,f0);let hinge=cr(sub(E,A),sub(W,E));
    if(len(hinge)<12){const g=cr(sub(E,A),V(mul(up,.2),fw,1));hinge=lerp(nm(g),nm(hinge),len(hinge)/12)}
    const UR=turn(u0,h0,u,hinge),md=ap(cy,nm([.75*s,.1,.65])),sw=mm(swing(md,u),mm(swing(ap(cy,u0),md),cy));B[r]=[spin(sw,UR,u,x.uk||.35,0),A];put(n('uarmb'),r,UR,B[r]);
    const FR=turn(f0,h0,sub(W,E),hinge),HR=turn(sub(BODY[n('knuck')],e[n('hand')]),BODY[n('across')],hd,hp);
    B[n('farm')]=[FR,V(B[n('uarmb')][1],ap(UR,sub(e[n('farm')],e[n('uarmb')])))];
    const tw=mm(turn(sub(e[n('hand')],e[n('farmb')]),BODY[n('across')],sub(W,E),hp),[[1,0,0],[0,1,0],[0,0,1]]);put(n('farmb'),n('farm'),spin(FR,tw,sub(W,E),.6,.001*s),B[n('farm')]);
    put(n('hand'),n('farmb'),HR,B[n('farmb')]);const pm=mul(cr(hd,hp),s),G=V(V(B[n('hand')][1],hd,7.6),pm,2.6);
    J[near?'H':'I']=G;J[near?'Hg':'Ig']=hp;J[near?'Hd':'Id']=hd;J[near?'E':'E2']=E;
    // leg
    const F=near?o.F:o.F2,fa=(near?o.a:o.a2)+one('fa',0),sw2=one('sw',11),out=one('out',8)*s,HP=V(P,ap(pr,[s*Math.abs(e.hipL[0]),0,0]));
    const L1=len(sub(e[n('shin')],e[n('hip')])),L2=len(sub(e[n('foot')],e[n('shin')]));
    const At=f?[s*F[0],180-F[1]+(x.up||0),one('fz',0)+(x.z||0)]:[s*sw2+one('hx',0)*0,180-F[1]+(x.up||0),F[0]-100];
    const kp=one(near?'kn':'kn2',one('kn',null)),pf=ap(pr,[0,0,1]),pu=ap(pr,[0,1,0]),kl=one('ko',.18)*s,pole=kp?[kp[0]*s,kp[1],kp[2]]:V(V(pf,[kl,0,0]),pu,o.k<0||f?.25:.25);
    const[K,AN]=limb(HP,At,L1,L2,pole),t0=sub(e[n('shin')],e[n('hip')]),s0=sub(e[n('foot')],e[n('shin')]);let kh=cr(sub(AN,K),sub(K,HP));const kd=cr(pole,sub(AN,HP)).map(v=>-v);
    const ref=[1,0,0],lat=ap(pr,ref),al=v=>dot(v,lat)<0?mul(nm(v),-1):nm(v);kh=lerp(al(kd),al(kh),cl(len(kh)/60));
    const TR=turn(t0,ref,sub(K,HP),kh),SR=turn(s0,ref,sub(AN,K),kh);
    B[n('hip')]=[part(mm(swing(ap(pr,t0),sub(K,HP)),pr),TR,.4),HP];put(n('thigh'),n('hip'),TR,B[n('hip')]);B[n('shin')]=[SR,K];
    const ft=x.fb?mm(pr,rx(fa)):mm(ry(out),rx(fa));B[n('foot')]=[ft,AN];const low=sm(-AN[1],-30-(x.toe||0),-19-(x.toe||0))*sm(fa,8,40);put(n('toe'),n('foot'),mm(ft,rx(-low*Math.min(fa,60)*.95)),B[n('foot')]);
    J[near?'A':'B']=AN;J[near?'K':'K2']=K;J[near?'af':'bf']=ft;J[near?'sf':'sf2']=V(AN,ap(SR,[0,5,7.5]));J[near?'sb':'sb2']=V(AN,ap(SR,[0,7,-8]));
  }
  J.P=P;J.S=B.chest[1];J.C=cy;J.N=V(B.neck[1],up,-3);J.M=mul(V(J.H,J.I),.5);J.HD=V(B.head[1],ap(B.head[0],[0,7,2]));J.o=o;return{B,J,o,x,m,t}
}
/* ---- drawing ---- */
let gl,cv,pb,ps,buf,mesh={},cache={},W0=0,cur='';
const COL={skin:[.69,.70,.725],hot:[.87,.13,.12],warm:[.90,.43,.40],kit:[.27,.29,.33],pad:[.24,.26,.30],steel:[.70,.73,.77],plate:[.20,.215,.25],rub:[.33,.35,.39],wood:[.66,.68,.71],white:[.45,.47,.5]};
const LIT=`uniform vec3 eye,cr_,cd_;vec3 lit(vec3 c,vec3 n,vec3 p,float gl){n=normalize(n);vec3 v=normalize(eye-p),k=normalize(cr_*-.62+vec3(0.,.85,0.)+cd_*.62),f=normalize(cr_*.95+vec3(0.,.25,0.)-cd_*.1);float d=max(0.,dot(n,k)*.86+.14);
float hemi=.5+.5*n.y;vec3 o=c*(mix(vec3(.27,.275,.29),vec3(.45,.455,.465),hemi)+vec3(1.,.995,.98)*d*.74+vec3(.9,.94,1.)*max(0.,dot(n,f))*.22);float rim=pow(1.-max(0.,dot(n,v)),3.);
vec3 hv=normalize(k+v);o+=vec3(1.)*pow(max(0.,dot(n,hv)),mix(16.,50.,gl))*mix(.09,.35,gl)+-c*rim*.30;return o;}`;
const VS=`precision highp float;attribute vec3 p,n;attribute vec4 bi,bw;attribute vec3 mu;attribute float cv;uniform vec4 bn[87];uniform mat4 vp;uniform float flatY;varying vec3 vn,vp3,rp;varying float vc;varying vec3 vm;
void main(){vc=cv;vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.);for(int i=0;i<4;i++){float w=i==0?bw.x:i==1?bw.y:i==2?bw.z:bw.w;int k=int((i==0?bi.x:i==1?bi.y:i==2?bi.z:bi.w)+.5)*3;a+=bn[k]*w;b+=bn[k+1]*w;c+=bn[k+2]*w;}
vec4 q=vec4(p,1.);vec3 s=vec3(dot(a,q),dot(b,q),dot(c,q));vn=vec3(dot(a.xyz,n),dot(b.xyz,n),dot(c.xyz,n));if(flatY>-1.){s.x-=s.y*.16*SGN;s.z-=s.y*.08;s.y=flatY;}rp=p;vm=mu;vp3=s;gl_Position=vp*vec4(s,1.);}`;
const FS=`precision highp float;varying vec3 vn,vp3,rp;varying float vc;varying vec3 vm;uniform vec4 flatC;uniform vec3 skin,hot,warm,kit;uniform float hy,sy,ky,fy,nk,so;`+LIT+`
void main(){if(flatC.a>0.){gl_FragColor=flatC;return;}vec3 c=skin;float mu=vm.y,m2=smoothstep(.44,.56,vm.z),e=floor(vm.x+.01),cv=clamp((vc-.5)*2.,-1.,1.);float m=smoothstep(.44,.56,mu);
float hl=hy+(rp.z>4.?(rp.z-4.)*.72:(rp.z-4.)*1.0)-smoothstep(5.2,6.6,abs(rp.x))*0.;float hair=smoothstep(-.5,.5,rp.y-hl)*(1.-step(.5,e));if(rp.y>sy&&rp.y>nk)c=mix(c,vec3(.25,.26,.29),hair);
float ax=abs(rp.x),s=0.;if(ax<19.&&rp.y<fy+2.){float leg=ky-ax*.12;s=smoothstep(-.18,.18,rp.y-leg)*smoothstep(.18,-.18,rp.y-fy);c=mix(c,kit,s);}
c=mix(c,mix(warm,mix(kit,hot,.62),s),m2*.95);c=mix(c,hot,m*.96);m=max(m,m2);
float fib=0.;if(m>.01){float a;if(rp.y<9.){float cx=8.4+max(0.,2.7-rp.y)*.13;a=atan(rp.z-1.,ax-cx)*9.+rp.y*.10;}else if(ax>17.){vec2 d=vec2(ax-17.3,rp.y-47.8);a=atan(rp.z-1.4,(d.x+d.y)*.707)*7.;}else if(rp.z>2.&&rp.y>34.)a=atan(rp.y-46.,19.-ax)*26.;else if(rp.z>2.)a=ax*3.2;else a=atan(rp.y-49.,20.-ax)*24.;
fib=sin(a*2.)*.6+sin(a*4.3+1.)*.4;}c*=1.+fib*.11*m*(1.-.45*s);
c*=1.+cv*mix(mix(.74,.25,s),.76,m);
if(e>.5)c=e>1.5?vec3(.2,.21,.23):vec3(.93);
if(rp.y<-45.){c=mix(c,vec3(.95),smoothstep(.15,-.15,rp.y+57.));c=mix(c,vec3(.27,.29,.33),smoothstep(.15,-.15,rp.y+61.8-max(0.,rp.z-4.)*.3));c=mix(c,vec3(.95),smoothstep(.12,-.12,rp.y-so));}
gl_FragColor=vec4(lit(c,vn,vp3,0.),1.);}`;
const PV=`precision highp float;attribute vec3 p,n;uniform mat4 vp,mo;uniform float flatY;varying vec3 vn,vp3;void main(){vec3 s=(mo*vec4(p,1.)).xyz;vn=mat3(mo[0].xyz/dot(mo[0].xyz,mo[0].xyz),mo[1].xyz/dot(mo[1].xyz,mo[1].xyz),mo[2].xyz/dot(mo[2].xyz,mo[2].xyz))*n;if(flatY>-1.){s.x-=s.y*.16*SGN;s.z-=s.y*.08;s.y=flatY;}vp3=s;gl_Position=vp*vec4(s,1.);}`;
const PF=`precision highp float;varying vec3 vn,vp3;uniform vec4 col;uniform vec4 flatC;`+LIT+`void main(){if(flatC.a>0.){gl_FragColor=flatC;return;}gl_FragColor=vec4(lit(col.rgb,vn,vp3,col.a),1.);}`;
const SG='-1.';
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const q=gl.createShader(t);gl.shaderSource(q,s.replace(/SGN/g,SG));gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(q));gl.attachShader(p,q)}
  'p n bi bw mu cv'.split(' ').forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name.replace('[0]','');u[a]=gl.getUniformLocation(p,a)}return{p,u}}
const vb=(d,t=34962)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};
function normals(P,T){const N=new Float32Array(P.length);for(let i=0;i<T.length;i+=3){const[a,b,c]=[T[i]*3,T[i+1]*3,T[i+2]*3],x=P[b]-P[a],y=P[b+1]-P[a+1],z=P[b+2]-P[a+2],p=P[c]-P[a],q=P[c+1]-P[a+1],r=P[c+2]-P[a+2],n=[y*r-z*q,z*p-x*r,x*q-y*p];for(const k of[a,b,c])for(let j=0;j<3;j++)N[k+j]+=n[j]}
  for(let i=0;i<N.length;i+=3){const l=Math.hypot(N[i],N[i+1],N[i+2])||1;N[i]/=l;N[i+1]/=l;N[i+2]/=l}return N}
function shape(k){ // unit solids: cylinder along y (r 1, y -1..1), box (-1..1), ball, ring round x
  const P=[],N=[],I=[],q=(a,b,c,d)=>I.push(a,b,c,a,c,d),v=(p,n)=>(P.push(...p),N.push(...n),P.length/3-1);
  if(k==='box')for(const[a,s]of[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]]){const n=[0,0,0];n[a]=s;const c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>{const p=[0,0,0];p[a]=s;p[(a+1)%3]=i*s;p[(a+2)%3]=j;return v(p,n)});q(...c)}
  const M=28;
  if(k==='cyl')for(let i=0;i<M;i++){const a=i/M*2*Math.PI,b=(i+1)/M*2*Math.PI,A=[Math.cos(a),0,Math.sin(a)],B=[Math.cos(b),0,Math.sin(b)];q(v([A[0],-1,A[2]],A),v([A[0],1,A[2]],A),v([B[0],1,B[2]],B),v([B[0],-1,B[2]],B));for(const s of[1,-1]){const n=[0,s,0],c=v([0,s,0],n),e=v([A[0],s,A[2]],n),f=v([B[0],s,B[2]],n);s>0?I.push(c,f,e):I.push(c,e,f)}}
  if(k==='ball'||k==='ring'){const X=k==='ball'?20:36,Y=k==='ball'?12:10;for(let i=0;i<=X;i++)for(let j=0;j<=Y;j++){const a=i/X*2*Math.PI;if(k==='ball'){const b=j/Y*Math.PI,p=[Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)];v(p,p)}else{const b=j/Y*2*Math.PI,n=[Math.sin(b),Math.cos(b)*Math.cos(a),Math.cos(b)*Math.sin(a)];v([n[0]*.09,Math.cos(a)*(1+.09*Math.cos(b)),Math.sin(a)*(1+.09*Math.cos(b))],n)}}for(let i=0;i<X;i++)for(let j=0;j<Y;j++){const a=i*(Y+1)+j;q(a,a+1,a+Y+2,a+Y+1)}}
  return{p:vb(new Float32Array(P)),n:vb(new Float32Array(N)),i:vb(new Uint16Array(I),34963),c:I.length}}
function init(){
  if(gl)return true;if(!self.BODY||Fig.ok===false)return false;
  try{cv=document.createElement('canvas');gl=cv.getContext('webgl',{alpha:true,antialias:true,stencil:true,premultipliedAlpha:true});if(!gl)throw Error('no WebGL');
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;cache={}});
    pb=prog(VS,FS);ps=prog(PV,PF);const b=Uint8Array.from(atob(BODY.b),c=>c.charCodeAt(0)).buffer,n=BODY.n,hv=BODY.hv;let o=0;
    const p=new Int16Array(b,0,n*3);o=n*6;const hi=new Uint16Array(b,o,hv);o+=hv*2;const hq=new Int16Array(b,o,hv*3);o+=hv*6;const bi=new Uint8Array(b,o,n*4);o+=n*4;const bw=new Uint8Array(b,o,n*4);o+=n*4;const mu=new Uint8Array(b,o,n*BODY.mus.length);o+=n*BODY.mus.length;const ey=new Uint8Array(b,o,n);o+=n;const cav=new Uint8Array(b,o,n);o+=n;o+=o%2;const T=new Uint16Array(b,o,BODY.t);
    const A=Float32Array.from(p,v=>v/100),F=A.slice();for(let i=0;i<hv;i++)for(let j=0;j<3;j++)F[hi[i]*3+j]=hq[i*3+j]/100;
    // the eyes: a dark iris where the ball faces forward
    const ec=[0,0].map((_,s)=>{let z=[0,0,0],k=0;for(let i=0;i<n;i++)if(ey[i]&&(A[i*3]>0)==!s){z=V(z,A.subarray(i*3,i*3+3));k++}return mul(z,1/k)});
    const kind=new Uint8Array(n);for(let i=0;i<n;i++)if(ey[i]){const d=nm(sub(A.subarray(i*3,i*3+3),ec[A[i*3]>0?0:1]));kind[i]=d[2]>.86?2:1}
    const nA=normals(A,T),nF=normals(F,T);buf={pA:[A,F],nA:[nA,nF],p:[vb(A),vb(F)],n:[vb(nA),vb(nF)],bi:vb(bi),bw:vb(bw),mu:gl.createBuffer(),cv:vb(cav),t:vb(T,34963),c:T.length,raw:mu,kind,n0:n};
    for(const k of['box','cyl','ball','ring'])mesh[k]=shape(k);
    gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);return true}
  catch(e){console.warn('3D figure off:',e.message);gl=null;Fig.ok=false;return false}}
const attr=(i,b,k,t=5126,norm=false)=>{gl.bindBuffer(34962,b);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,k,t,norm,0,0)};
const m4=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let v=0;for(let k=0;k<4;k++)v+=a[k*4+r]*b[c*4+k];o[c*4+r]=v}return o};
function camera(c,yaw,pitch,dist,s){const y=yaw*R,p=pitch*R,d=[Math.sin(y)*Math.cos(p),Math.sin(p),Math.cos(y)*Math.cos(p)],eye=V(c,d,dist),r=nm(cr([0,1,0],d)),u=cr(d,r);
  const v=[r[0],u[0],d[0],0,r[1],u[1],d[1],0,r[2],u[2],d[2],0,-dot(r,eye),-dot(u,eye),-dot(d,eye),1],f=dist/s,n=dist*.3,z=dist*2.2;return{eye,r,u,d,vp:m4([f,0,0,0,0,f,0,0,0,0,(z+n)/(n-z),-1,0,0,2*z*n/(n-z),0],v)}}
/* ---- props: each is [solid, centre, axis along its length, half sizes, colour, shine] ---- */
const tube=(a,b,r,c='steel',g=.8)=>['cyl',mul(V(a,b),.5),sub(b,a),[r,len(sub(b,a))/2,r],c,g];
const box=(c,s,col='pad',g=.1,up=[0,1,0],right=[1,0,0])=>['box',c,up,s,col,g,right];
const plate=(c,a,r,w,col='plate')=>['cyl',c,a,[r,w,r],col,.35];
function gear(f){const{J,o,x,t}=f,out=[],q=(a,l=0)=>[l,180-a[1],a[0]-100],at=(p,l)=>typeof p==='string'?J[p]:typeof p[0]==='string'?V(J[p[0]],[l||0,p[2]||0,p[1]||0]):q(p,l);
  for(const p of x.x||[]){const k=p[0];
    if(k==='box'){const[,X,Y,w,h,s,c,cx]=p;out.push(box([cx||0,180-Y-h/2,X+w/2-100],[s,h/2,w/2],c||'pad'))}
    else if(k==='pad'){const a=q(p[1]),b=q(p[2]),d=nm(sub(b,a));out.push(box(mul(V(a,b),.5),[p[3],len(sub(b,a))/2,p[4]||3],p[5]||'pad',.1,d))}
    else if(k==='t'){const l=p[4];for(const s of l?[-l,l]:[0])out.push(tube(at(p[1],s),at(p[2],s),p[3],p[5]||'steel'))}
    else if(k==='x'){const c=at(p[1]);out.push(tube(V(c,[-p[2],0,0]),V(c,[p[2],0,0]),p[3],p[4]||'steel'))}
    else if(k==='wheel'){const c=at(p[1],p[4]||0);out.push(['ring',c,[0,1,0],[p[2]*(p[3]||1),p[2],p[2]],p[5]||'steel',.6]);if(p[6])out.push(plate(c,[1,0,0],p[2]*.93,1.6,p[6]))}
    else if(k==='bar'||k==='curl'){const c=p[1]?at(p[1]):J.M,L=k==='bar'?62:44,r=p[2]||(k==='bar'?15:10);out.push(tube(V(c,[-L,0,0]),V(c,[L,0,0]),1.25));for(const s of[-1,1]){out.push(plate(V(c,[s*(L-9),0,0]),[1,0,0],r,2.4));out.push(plate(V(c,[s*(L-5),0,0]),[1,0,0],r*.72,1.5,'rub'))}}
    else if(k==='db')for(const s of p[1]||'HI'){const c=J[s],g=J[s+'g'];out.push(tube(V(c,g,-5),V(c,g,5),1.2));for(const e of[-1,1]){out.push(plate(V(c,g,e*7.6),g,5,2.6,'rub'));out.push(plate(V(c,g,e*10.3),g,3.8,.5,'plate'))}}
    else if(k==='odb'){const c=J.M,a=p[1]?[0,1,0]:nm(V(J.Hd,J.Id)),b=V(c,a,p[1]?-4:7);out.push(tube(V(b,a,-7),V(b,a,7),1.4));for(const e of[-1,1])out.push(plate(V(b,a,e*9),a,6.4,3.4,'rub'),plate(V(b,a,e*12.6),a,5,.5,'plate'))}
    else if(k==='ball')out.push(['ball',J.M,[0,1,0],[p[1]||7,p[1]||7,p[1]||7],'plate',.3]);
    else if(k==='kb'){const c=J.M,d=nm(V(J.Hd,J.Id)),b=V(c,d,13);out.push(['ball',b,d,[8.5,8,8.5],'plate',.35]);for(const s of[-1,1])out.push(tube(V(c,[s*5.5,0,0]),V(b,[s*4.5,0,0]),1.3,'plate'));out.push(tube(V(c,[-6,0,0]),V(c,[6,0,0]),1.4,'plate'))}
    else if(k==='grip')for(const s of'HI'){const c=J[s],g=J[s+'g'];out.push(tube(V(c,g,-6),V(c,g,6),1.7,'rub',.2))}
    else if(k==='glove')for(const s of'HI')out.push(['ball',V(J[s],J[s+'d'],.5),J[s+'d'],[6.2,7.6,6.4],'plate',.5]);
    else if(k==='cable'){const a=at(p[1],p[3]||0);for(const s of p[2]||'M')out.push(tube(a,J[s],.55,'white',.2))}
    else if(k==='sled'){const A=J.af,c=V(mul(V(J.A,J.B),.5),ap(A,[0,-8.6,6]));out.push(box(c,[25,1.6,18],'rub',.2,ap(A,[0,1,0])));for(const s of[-1,1])out.push(plate(V(V(c,[s*31,0,0]),ap(A,[0,-6,0])),[1,0,0],14,3),tube(V(c,ap(A,[0,-6,0])),V(V(c,[s*36,0,0]),ap(A,[0,-6,0])),1.4))}
    else if(k==='crank'){const c=q(p[1]);out.push(tube(V(c,[-7,0,0]),V(c,[7,0,0]),2.4));for(const[a,s]of[['A',-1],['B',1]]){const e=V(J[a],[0,-8,11]);e[0]=s*7;out.push(tube(V(c,[s*7,0,0]),e,1.3));out.push(box(V(J[a],[0,-8.3,11]),[5,1,4],'rub'))}}
    else if(k==='rail'){const y=J.M[1],z=J.M[2];out.push(tube([-52,y,z],[52,y,z],1.5));for(const s of[-52,52])out.push(tube([s,0,z],[s,y+3,z],2.4,'pad',.2),box([s,1.2,z],[3,1.2,20],'pad'))}
    else if(k==='treads')for(const s of'AB')out.push(box(V(J[s],ap(J[s==='A'?'af':'bf'],[0,-8.4,7])),[6,1.4,14],'rub',.2,ap(J[s==='A'?'af':'bf'],[0,1,0])));
    else if(k==='rope'){const a=t*2*Math.PI,N=26;let l=null;const c=(J.H[1]+J.I[1])/2;for(let i=0;i<=N;i++){const z=i/N*Math.PI,r=Math.pow(Math.sin(z),.6)*(Math.cos(a)<0?84:c-1.2),w=Math.cos(z)*Math.abs(J.I[0]),e=V(lerp(J.H,J.I,i/N),[0,-Math.cos(a)*r,-Math.sin(a)*r]);if(l)out.push(tube(l,e,.8,'plate',.2));l=e}}
    else if(k==='whips')for(const s of'HI'){let l=null;for(let i=0;i<=26;i++){const z=i/26,h0=J[s],e=[h0[0]*(1-z*.6),h0[1]*(1-Math.min(1,z*1.5))+2+Math.max(0,Math.sin((z*2.4-t-(s==='H'?0:.5))*2*Math.PI))*24*Math.min(1,z*5)*(1-z),h0[2]+z*82];if(l)out.push(tube(l,e,1.7,'rub',.2));l=e}}
    else if(k==='water')out.push(['cyl',[0,p[1],0],[0,1,0],[52,.3,104],'water',.8,[1,0,0]]);
    else if(k==='fn')out.push(...p[1]({J,o,t,tube,box,plate,V,q}));
  }return out}
COL.water=[.35,.62,.95];
function rig(name,at){ // framing that holds still through the whole loop
  if(at==null&&cache[name]?.c)return cache[name];const x=X3[name]||{},P=[],n=(x.q||MOVES[name].p).length*2,seen=new Set((x.x||[]).map(p=>p[0]));
  for(let i=0;i<(at==null?n:1);i++){const f=solve(name,at??i/n),B=f.B;for(const k in B)P.push([B[k][1],k==='head'?0:/hand/.test(k)?11:/toe/.test(k)?7:/thigh|pelvis|chest/.test(k)?13:8]);P.push([f.J.HD,12]);if(!x.free)for(const g of gear(f)){const[k,c,a,s]=g,M=fr(a,g[6]||(Math.abs(nm(a)[0])>.9?[0,0,1]:[1,0,0])),Y=M[0],X=M[1],Z=cr(X,Y);if(g[4]==='water')continue;const pt=(u,v,w)=>P.push([V(V(V(c,X,u*s[0]),Y,v*s[1]),Z,w*s[2]),1]);if(k==='ring'){for(let j=0;j<8;j++)P.push([V(c,[0,Math.cos(j*.785)*s[1],Math.sin(j*.785)*s[2]]),3])}else for(const e of[-1,1])for(let j=0;j<8;j++)k==='box'?pt(j&1?1:-1,e,j&2?1:-1):pt(Math.cos(j*.785),e,Math.sin(j*.785))}}
  return at==null?cache[name]={c:P}:{c:P}}
function frame(name,yaw,pitch){const{c:P}=rig(name),q=camera([0,0,0],yaw,pitch,1,1);let a=[1e9,1e9],b=[-1e9,-1e9],z=[1e9,-1e9];for(const[p,r]of P){const u=dot(p,q.r),v=dot(p,q.u),d=dot(p,q.d);a=[Math.min(a[0],u-r),Math.min(a[1],v-r)];b=[Math.max(b[0],u+r),Math.max(b[1],v+r)];z=[Math.min(z[0],d-r),Math.max(z[1],d+r)]}
  const u=(a[0]+b[0])/2,v=(a[1]+b[1])/2,d=(z[0]+z[1])/2,s=Math.max(b[0]-a[0],b[1]-a[1])/2;return{c:V(V(mul(q.r,u),q.u,v),q.d,d),s:s*(1.03+Math.min(.16,(z[1]-d)/1400))}}
function render(name,t,yaw,px,o={}){
  if(!init())return null;const x=X3[name]||{},f=solve(name,t),v=yaw+(x.view??(MOVES[name].v==='f'?-28:-58)),pit=o.pitch??x.pitch??9,k=Math.round(v)+'/'+pit,F=rig(name,o.tight?t:null);F.f??={};const g=F.f[k]??=frame(name,v,pit);
  if(cv.width!==px){cv.width=cv.height=px}gl.viewport(0,0,px,px);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);
  const C=camera(g.c,v,pit,620,g.s*(o.zoom||1)),mus=o.mus||MOVES[name].m,h0=h();
  if(cur!==mus){cur=mus;const l=mus.split(' ').map(q=>BODY.mus.indexOf(q)).filter(i=>i>=0),A=new Float32Array(buf.n0*3);for(let i=0;i<buf.n0;i++){A[i*3]=buf.kind[i];l.forEach((j,k)=>{const c=i*3+(k?2:1);A[c]=Math.max(A[c],buf.raw[i*BODY.mus.length+j]/255)})}gl.bindBuffer(34962,buf.mu);gl.bufferData(34962,A,gl.DYNAMIC_DRAW)}
  const M=new Float32Array(87*4);BODY.bones.forEach((b,i)=>{const[r,p]=f.B[b],e=ap(r,h0[b]);for(let a=0;a<3;a++)M.set([r[0][a],r[1][a],r[2][a],p[a]-e[a]],(i*3+a)*4)});
  const things=gear(f).map(([s,c,a,z,col,sh,rt])=>{const m=fr(a,rt||(Math.abs(nm(a)[0])>.9?[0,0,1]:[1,0,0])),X=mul(m[1],z[0]),Y=mul(m[0],z[1]),Z=mul(cr(m[1],m[0]),z[2]);return s==='ring'?[s,[z[0],0,0,0,0,z[1],0,0,0,0,z[2],0,...c,1],col,sh]:[s,[...X,0,...Y,0,...Z,0,...c,1],col,sh]});
  const hand=x.open===2?2:x.open?0:1;if(hand===2&&!buf.p[2])for(const k of['p','n'])buf[k][2]=vb(buf[k+'A'][1].map((v,i)=>buf.pA[0][i-i%3]>0?buf[k+'A'][0][i]:v));
  const pass=(fy,fc)=>{
    gl.useProgram(ps.p);gl.disableVertexAttribArray(2);gl.disableVertexAttribArray(3);gl.disableVertexAttribArray(4);gl.disableVertexAttribArray(5);gl.uniformMatrix4fv(ps.u.vp,false,C.vp);gl.uniform1f(ps.u.flatY,fy);gl.uniform4fv(ps.u.flatC,fc);gl.uniform3fv(ps.u.eye,C.eye);gl.uniform3fv(ps.u.cr_,C.r);gl.uniform3fv(ps.u.cd_,C.d);
    for(const[s,m,c,g]of things){if(c==='water'){continue}const q=mesh[s];attr(0,q.p,3);attr(1,q.n,3);gl.bindBuffer(34963,q.i);gl.uniformMatrix4fv(ps.u.mo,false,m);gl.uniform4fv(ps.u.col,[...COL[c],g||0]);gl.drawElements(4,q.c,5123,0)}
    gl.useProgram(pb.p);gl.uniformMatrix4fv(pb.u.vp,false,C.vp);gl.uniform1f(pb.u.flatY,fy);gl.uniform4fv(pb.u.flatC,fc);gl.uniform3fv(pb.u.eye,C.eye);gl.uniform3fv(pb.u.cr_,C.r);gl.uniform3fv(pb.u.cd_,C.d);gl.uniform4fv(pb.u.bn,M);gl.uniform3fv(pb.u.skin,COL.skin);gl.uniform3fv(pb.u.hot,COL.hot);gl.uniform3fv(pb.u.warm,COL.warm);gl.uniform3fv(pb.u.kit,COL.kit);
    gl.uniform1f(pb.u.hy,h0.head[1]+5);gl.uniform1f(pb.u.nk,h0.head[1]-2.5);gl.uniform1f(pb.u.so,BODY.floor+1.7);gl.uniform1f(pb.u.sy,h0.neck[1]+4);gl.uniform1f(pb.u.ky,-6);gl.uniform1f(pb.u.fy,h0.belly[1]+1);
    attr(0,buf.p[hand],3);attr(1,buf.n[hand],3);attr(2,buf.bi,4,5121);attr(3,buf.bw,4,5121,true);attr(4,buf.mu,3);attr(5,buf.cv,1,5121,true);gl.bindBuffer(34963,buf.t);gl.drawElements(4,buf.c,5123,0)};
  if(!x.float){gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);gl.enable(gl.BLEND);gl.blendFunc(1,771);gl.depthMask(false);pass(0,[0,0,0,.13]);gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.STENCIL_TEST)}
  pass(-9,[0,0,0,0]);
  for(const[s,m,c]of things)if(c==='water'){gl.useProgram(ps.p);for(const i of[2,3,4,5])gl.disableVertexAttribArray(i);gl.uniform1f(ps.u.flatY,-9);gl.uniform4fv(ps.u.flatC,[.42,.52,.6,.6]);gl.enable(gl.BLEND);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);gl.blendFunc(1,771);const q=mesh[s];attr(0,q.p,3);attr(1,q.n,3);gl.bindBuffer(34963,q.i);gl.uniformMatrix4fv(ps.u.mo,false,m);gl.drawElements(4,q.c,5123,0);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE)}
  return cv}
self.Fig={ok:undefined,solve,init,render,
  draw(c,name,t,yaw=0,o){const g=render(name,t,yaw,c.width,o);if(!g)return false;const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.drawImage(g,0,0);return true},
  still:n=>X3[n]?.st??(MOVES[n].c?0:1/MOVES[n].p.length),
  shot(n,px){const c=document.createElement('canvas');c.width=c.height=px;return Fig.draw(c,n,Fig.still(n),0,{tight:1})?c:null}};
}
