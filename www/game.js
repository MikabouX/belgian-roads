/* Belgian Roads. Inclut three.js (licence MIT, https://threejs.org). */
(()=>{var Tx=Object.defineProperty;var cc=(n,e)=>{for(var t in e)Tx(n,t,{get:e[t],enumerable:!0})};var qf={};cc(qf,{PPOS:()=>Rt,S:()=>l,TUT:()=>ia,clamp:()=>kt,doContinue:()=>Wf,emit:()=>fe,frame:()=>Xf,greaseOpen:()=>Tc,initState:()=>zf,kmh:()=>_c,move:()=>Ai,objMet:()=>Co,objectives:()=>ra,on:()=>Et,pick:()=>wt,progress:()=>Ro,rand:()=>le,setMode:()=>Ti,shift:()=>is,skipFinale:()=>No,startBonus:()=>Hf,startEndless:()=>Gf,startLevel:()=>Bf,startTitle:()=>aa,stepWorld:()=>Rc,unlocked:()=>To,update:()=>u0,useCanette:()=>Po,useCornets:()=>wc,useGrease:()=>Ac,useRoadstar:()=>Lo,vel:()=>wi});var at=[-5.25,-1.75,1.75,5.2],Cf=[-12.2,-15.7,-19.2],go=[.75,1,1.3],Vm=[.7,1,1.7],Wm=[-3.5,0,3.45],bs={aube:{g:["#26346c","#8a5c99","#f08c7c","#ffd59c"],sun:{x:.74,y:.86,r:19,c:"#fff3d6",h:"#ffc48c"},key:"#ffc9a0",keyI:2.5,amb:"#8f86c8",gnd:"#8a6a62",ambI:1.55,haze:"#f3bfa0",cloud:["#ffdccd","#e3a0a4"],sil:["#b393ad","#7a648f"],lights:.45},jour:{g:["#2374cf","#5aa9ee","#a9daf6","#dff1f8"],sun:{x:.24,y:.32,r:15,c:"#fffbe8",h:"#fffadc"},key:"#fff1d2",keyI:3.1,amb:"#b8dcff",gnd:"#8fa56a",ambI:1.5,haze:"#cfe8f2",cloud:["#ffffff","#d3e5f2"],sil:["#a3c6d6","#7aa7bb"],lights:0},dore:{g:["#35579b","#d98f76","#ffc169","#ffe3a4"],sun:{x:.3,y:.78,r:23,c:"#fff6cf",h:"#ffd682"},key:"#ffcf8a",keyI:3.1,amb:"#b09acb",gnd:"#a07a4a",ambI:1.35,haze:"#ffd08c",cloud:["#ffe3b5","#f2a878"],sil:["#cf9565","#96615a"],lights:.2},pluie:{g:["#27304f","#4b5273","#7b7a90","#a9a0a8"],sun:null,key:"#b9c4e2",keyI:1.25,amb:"#8d9ac4",gnd:"#4b5060",ambI:1.75,haze:"#8f909f",cloud:["#5f6480","#3f4664"],sil:["#646884","#454a69"],lights:.8,rain:1,wet:1},nuit:{g:["#050919","#0e1838","#1b2c5a","#31457a"],sun:{x:.24,y:.3,r:13,c:"#f4f1dc",h:"#becdff",moon:1},key:"#9db4ff",keyI:.95,amb:"#4c60a8",gnd:"#232c4a",ambI:1.35,haze:"#2a3c69",cloud:["#22305c","#172148"],sil:["#17244d","#0d1736"],lights:1,stars:1,wet:.35},lever:{g:["#15385f","#3d7996","#f3a25c","#ffe1a6"],sun:{x:.62,y:.9,r:26,c:"#fff0c0",h:"#ffbe6e"},key:"#ffc387",keyI:2.6,amb:"#86a6c6",gnd:"#7d7a5a",ambI:1.5,haze:"#f0bd8c",cloud:["#ffca9a","#cb8b8b"],sil:["#6a8799","#415f77"],lights:.4}},Qr={bxl:{sky:"aube",hill:.35,grass:"#7fae66",fields:["#7fae66","#8ab56c","#6fa05e"],deco:{tree:5,house:6,tower:4,bush:3,poplar:1,frit:.6}},mons:{sky:"jour",hill:.7,grass:"#78bb52",fields:["#86c458","#e3d252","#6bb050","#c1a068","#9bd066"],deco:{tree:5,poplar:5,cow:3,house:2,turbine:1.4,bush:3,frit:.7}},val:{sky:"dore",hill:.6,grass:"#a9b554",fields:["#ecc956","#ddb547","#bdbd59","#cf9048"],deco:{poplar:4,hay:5,tree:3,house:1.5,pylon:1,bush:2,frit:.6}},liege:{sky:"pluie",hill:1.1,grass:"#6b9a56",fields:["#6b9a56","#5c8a4f","#78a25c"],deco:{tree:6,fir:3,pylon:1.5,house:2.5,bush:3,frit:.5}},ard:{sky:"nuit",hill:1.7,grass:"#55915a",fields:["#477f4e","#528c56"],deco:{fir:12,tree:2,bush:2,house:.7,frit:.2}},anv:{sky:"lever",hill:.2,grass:"#8cc165",fields:["#8cc165","#a5d06c","#7ab45a","#d0cb62"],deco:{poplar:5,cow:4,windmill:1.2,turbine:1.4,tree:2,house:1.5,bush:2,frit:.6}},bfr:{sky:"jour",sk:"val",hill:.8,grass:"#9ac658",fields:["#ecc956","#9ac658","#ddb547","#b9ca59"],deco:{poplar:4,hay:5,tree:3,house:1,bush:2}},bde:{sky:"jour",sk:"mons",hill:1,grass:"#68b04e",fields:["#68b04e","#86c658","#589c45"],deco:{fir:5,tree:4,turbine:2,bush:2,house:.6}},blux:{sky:"dore",sk:"liege",hill:1.3,grass:"#84aa53",fields:["#84aa53","#abb855","#6c9c55"],deco:{fir:6,tree:4,house:1,bush:2}},bnl:{sky:"jour",sk:"anv",hill:.05,grass:"#8cc165",fields:["#ea4b46","#f6da46","#8cc165","#f488b4","#a5d06c"],deco:{windmill:2,poplar:4,cow:4,turbine:1,bush:2,house:1},red:1}},Bn=[{id:"bxl",route:"R0",ring:!0,km:14,len:2200,jam:4,works:6,folk:["manneken"],theme:"bxl",obj:[{k:"cub",n:60},{k:"crash",n:1}],sched:[]},{id:"mons",route:"E19",km:55,len:3e3,jam:8,works:12,folk:["gilles","giants"],theme:"mons",obj:[{k:"amb",n:2},{k:"holes",n:0}],sched:[[.24,"amb"],[.5,"amb"],[.74,"amb"]]},{id:"val",route:"E19",km:35,len:3600,country:"fr",jam:9,works:12,folk:["dragon","gilles"],theme:"val",bonus:"fr",obj:[{k:"near",n:3},{k:"flash",n:0}],sched:[[.3,"cam"],[.62,"cam"]]},{id:"liege",route:"E40",km:45,len:4200,country:"de",jam:11,works:14,folk:["tchantches","moussis"],theme:"liege",bonus:"de",obj:[{k:"cub",n:130},{k:"crash",n:1}],sched:[]},{id:"ard",route:"E411",km:130,len:4800,country:"lux",jam:7,works:16,folk:["stilts","moussis"],theme:"ard",bonus:"lux",obj:[{k:"fast",n:1200},{k:"holes",n:0}],sched:[]},{id:"anv",route:"E19",km:50,len:5400,country:"nl",jam:12,works:12,folk:["brabo","giants"],theme:"anv",bonus:"nl",boss:!0,obj:[{k:"near",n:4},{k:"crash",n:2}],sched:[]}],Xm=[[{k:"cub",n:90},{k:"crash",n:0}],[{k:"near",n:4},{k:"crash",n:0}],[{k:"cub",n:120},{k:"holes",n:0}],[{k:"fast",n:1500},{k:"crash",n:0}],[{k:"cub",n:170},{k:"crash",n:1}],[{k:"near",n:6},{k:"crash",n:1}]],qm=["nuit","dore","pluie","nuit","lever","nuit"],vs={fr:{item:"croissant",theme:"bfr",len:1450,speed:31,route:"A2"},de:{item:"bretzel",theme:"bde",len:2800,speed:68,route:"A44"},lux:{item:"jerrycan",theme:"blux",len:1350,speed:31,route:"A6"},nl:{item:"stroopwafel",theme:"bnl",len:1150,speed:27,route:"A16"}},$m={cam:1,entree:1,pepe:1,tracteur:1,praline:1,speeder:2,speculoos:2,pistolet:2,caravan:3,choux:3,mayo:3,boar:4,ice:4,fog:4,convoi:5},St={len:120,large:15,demi:1.9,avant:60,ou:92,devant:17,duree:3,vise:1.4,frein:.62,tient:1.9,vide:[-30,55],rail:[50,104]},ts=n=>at[3]+St.large*Math.max(0,1-n/St.len)**2,ea=["#d9423f","#f2f2ee","#2f74c4","#2c3038","#9aa3b0","#eeb43a","#3f9a5d","#7d3f86","#dd6a34","#1f8f95"],ta=["#4fb0f0","#e8413a","#ffd02e","#3fae5f","#f07ab2","#f4f1e8","#2b3040","#8d5bd6"],uc=5,hc={fort:.5,t:4.5,doux:.8},na={wait:9,len:5},Ar={warn:2.1,back:14},di={at:.84,ravito:8.5,hp:10,tir:1,stop:2.3,fin:7.4},Si=[{id:"titine",price:0,paint:0,perk:null},{id:"camion",price:300,paint:1,perk:"cornet"},{id:"break",price:700,paint:3,perk:"life"},{id:"cuistax",price:1200,paint:2,perk:"magnet"},{id:"tracteur",price:1900,paint:3,perk:"holes"},{id:"roadstar",price:2800,paint:1,perk:"rocket"}],tn={avec:"cuistax",prix:13,bac:24,max:99,cadeau:6,vite:46,pause:.28,lourd:3,pv:300},If=["manneken","gilles","giants","dragon","tchantches","moussis","stilts","brabo"],Pf=20;var ln=.1,dc=210,_s=dc+1,fc=3,xo=4,Ax=30,bo=3,Ym=999,ns=new Uint8Array(_s*4),zs=new Int16Array((_s+fc+xo+1)*4),ys=new Float32Array(_s*96),jm=[],Lf=n=>n.hit&&!n.ko&&!n.bonus&&n.type!=="speeder",Rx=(n,e,t)=>Math.abs(at[n]-e)<(2+t)/2-.4;function Zm(n,e,t){let i=t-(n.spd||0),s=n.s-e-2.7-bo,r=n.s+n.l-e-.5+bo;return i<.5?s<0&&r>0?[0,dc]:null:r<0?null:[Math.max(0,Math.floor(s/i/ln)),Math.ceil(r/i/ln)]}function yo(n,e,t,i,s){let r=Math.min(dc,Math.ceil(e/ln)+1),a=n.filter(c=>c!==t&&!c.ko&&!c.bonus&&c.type!=="speeder"&&(c.hit||c.solid)).sort((c,u)=>u.s-c.s),o=[-1,-1,-1,-1];a.length*_s>ys.length&&(ys=new Float32Array(a.length*_s*2)),jm=a.map((c,u)=>{let f=c.solid&&!c.free&&!c.jam&&c.v0>0,p=c===i,d=p?s:c.v0||c.spd||0,h=f?o[c.lane]:-1,x=u*_s,y=c.s,g=p?c.free?s:Math.min(c.spd,s):c.spd||0;if(c.type==="insere")for(let m=0;m<=r;m++)ys[x+m]=y,m*ln>(c.reste||0)&&(g=Math.min(c.vmax,g+14*ln)),y+=g*ln;else if(f)for(let m=0;m<=r;m++){ys[x+m]=y;{let v=h>=0?ys[h*_s+m]:0,T=h>=0&&m<r?(ys[h*_s+m+1]-v)/ln:0;g=h>=0&&v-y-c.l<13&&T<d?Math.max(T,g-26*ln):Math.min(d,g+8*ln)}y+=g*ln}else for(let m=0;m<=r;m++)ys[x+m]=y+g*ln*m;return c.solid&&c.lane>=0&&(o[c.lane]=u),c})}var vo=[];function pc(n,e,t,i={}){let s=Math.min(dc,Math.ceil((i.duree||20)/ln));if(ns.fill(0),zs.fill(Ym),jm.forEach((f,p)=>{if(!f.hit)return;let d=p*_s,h=f.solid&&f.lane>=0&&(!f.free||f.type==="insere");for(let x=Math.max(0,Math.floor((ys[d]-n-10-2.7-bo)/t/ln));x<=s;x++){let y=ys[d+x],g=n+10+t*x*ln;if(y>g+2.7+bo)continue;if(y+f.l<g+.5-bo)break;let m=f.type==="caravan"?at[f.lane]+Math.sin((e+x*ln)*1.4+f.ph)*1.9:f.type==="boar"?f.x+f.dir*7*Math.max(0,x*ln-Math.max(0,(f.s-n-95)/t)):h?at[f.lane]:f.x;for(let v=0;v<4;v++)Rx(v,m,f.w)&&(ns[x*4+v]=1)}}),i.ferme)for(let f=Math.round(i.ferme[1]/ln),p=Math.min(s,i.ferme[2]/ln);f<=p;f++)ns[f*4+i.ferme[0]]=1;let r=0,a=0;vo.length=0;let o=f=>{for(;f<s&&ns[f*4]&&ns[f*4+1]&&ns[f*4+2]&&ns[f*4+3];)f++;for(let p=0;p<4;p++)ns[f*4+p]||(zs[f*4+p]=0);return r=f},c=(f,p,d)=>{for(let h=p;h<=d&&h<=s;h++)if(ns[h*4+f])return!1;return!0},u=0;for(i.bande!==void 0?zs[i.bande]=0:u=o(0);u<s;u++){u>r&&(a++,vo.push(r*ln),u=o(u));for(let f=0;f<4;f++){let p=zs[u*4+f];if(p!==Ym){if(!ns[(u+1)*4+f]&&!(f===3&&p>=Ax)){let d=(u+1)*4+f,h=f===3?p+1:0;h<zs[d]&&(zs[d]=h),r=Math.max(r,u+1)}for(let d=f-1;d<=f+1;d+=2){if(d<0||d>3||!c(f,u,u+1)||!c(d,u+1,u+fc+xo))continue;let h=(u+fc+xo)*4+d,x=d===3?xo:0;x<zs[h]&&(zs[h]=x),r=Math.max(r,u+fc+xo)}}}}return a}var Uf={};function Et(n,e){(Uf[n]=Uf[n]||[]).push(e)}function fe(n,...e){let t=Uf[n];if(t)for(let i of t)i(...e)}var Ze=(n,e)=>fe("sfx",n,e),Qe=(n,e,t)=>fe("msg",n,e,t),Di=(n,e)=>fe("pop",n,e),le=(n,e)=>n+Math.random()*(e-n),wt=n=>n[Math.floor(Math.random()*n.length)],kt=(n,e,t)=>n<e?e:n>t?t:n,Ei=n=>{n=n.slice();for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n};function e0(n){let e=0;for(let i of n)e+=i[1];let t=Math.random()*e;for(let i of n)if((t-=i[1])<0)return i[0];return n[0][0]}var l={mode:"boot",player:{lane:2,x:at[2],vx:0,inv:0,lift:0,hop:0}},Rt=()=>l.pos+10,t0=()=>({cub:0,crash:0,holes:0,amb:0,near:0,flash:0,fast:0,mult:1,cpCrash:0,passed:0,grease:0,said:{}}),wi=()=>l.speed*go[l.gear]*(l.fly>0?1.12:1)*(1-.55*l.drag),_c=()=>l.bonus&&l.bonus.kind==="de"?Math.round([220,260,300][l.gear]*(1-.55*l.drag)):Math.round(120*go[l.gear]*(1-.55*l.drag)),To=n=>l.tour>0||l.endless||l.level>=$m[n],Ro=()=>l.bonus?l.dist/l.bonus.len:l.endless?l.dist%l.leg/l.leg:l.dist/l.lv.len,ra=(n,e)=>e?Xm[n]:Bn[n].obj;function Co(n,e=l.st){return n.k==="crash"||n.k==="holes"||n.k==="flash"?e[n.k]<=n.n:e[n.k]>=n.n}function zf(){Object.assign(l,{mode:"title",level:0,tour:0,d:0,lv:Bn[0],endless:!1,leg:1500,score:0,lives:3,maxLives:3,dist:0,speed:24,base:24,pos:0,nextSpawn:0,objs:[],deco:[],bridges:[],opp:[],amb:null,bau:0,shake:0,flash:0,stop:0,drag:0,continued:!1,t:0,sirenT:0,gear:1,cornets:0,roadstars:0,fly:0,decoNext:0,oppNext:0,bridgeNext:200,vibT:2,camBeep:0,mult:1,multP:0,laneEnd:[0,0,0,0],smoothFrom:1e9,bonus:null,star:0,slow:0,slowOn:!1,ts:1,mayo:0,grease:0,lock:0,fog:0,fogT:0,fogNext:0,radioNext:0,newsT:0,sprint:!1,st:t0(),marks:[],sched:[],nearC:null,buf:null,tut:null,boss:null,bossDone:!1,bossDist:0,veille:0,entreeNext:0,ravito:null,shots:[],tir:0,recul:0,fin:null,cans:0,canT:0,jets:[],theme:"bxl",sky:"aube",tunnel:0,legN:0,perk:null}),l.player={lane:2,x:at[2],vx:0,inv:0,lift:0,hop:0}}function Io(n,e){l.theme=n,l.sky=e||Qr[n].sky,fe("theme",n,l.sky)}function Mc(){for(l.deco=[],l.opp=[],l.decoNext=l.pos-16;l.decoNext<l.pos+330+20;)n0();for(let n=l.pos+10;n<l.pos+330;n+=le(25,70))i0(n);l.oppNext=l.pos}function Sc(){l.dist=0,l.objs=[],l.bridges=[],l.amb=null,l.bau=0,l.gear=1,l.fly=0,l.mult=1,l.multP=0,l.star=0,l.slow=0,l.slowOn=!1,l.ts=1,l.mayo=0,l.grease=0,l.lock=0,l.fog=0,l.fogT=0,l.sprint=!1,l.st=t0(),l.drag=0,l.stop=0,l.boss=null,l.bossDone=!1,l.ravito=null,l.shots=[],l.jets=[],l.canT=0,l.recul=0,l.fin=null,l.laneEnd=[0,0,0,0],l.smoothFrom=1e9,l.marks=[],l.sched=[],l.nearC=null,l.buf=null,l.tut=null,l.tunnel=0,Object.assign(l.player,{lane:2,x:at[2],vx:0,inv:0,lift:0,hop:0}),fe("reset")}function Ec(n){for(;n<520;)n+=r0(n);l.nextSpawn=l.pos+(n-520)}function Bf(n){l.level=n.level,l.tour=n.tour||0,l.endless=!1,l.perk=n.perk||null;let e=l.lv=Bn[l.level],t=l.d=l.level+l.tour*5;l.bonus=null,l.score=0,l.continued=!1,l.maxLives=l.lives=l.perk==="life"?4:3,l.cans=n.cans||0,l.cornets=l.perk==="cornet"?1:0,l.roadstars=l.perk==="rocket"?1:0,l.base=l.speed=t===0?24:Math.min(40,26.5+t*2.3),Sc(),Io(e.theme,l.tour?qm[l.level]:null),Mc(),l.marks=[{at:165,kind:"gantry",city:"to",km:e.km},{at:e.len/3,kind:"gantry",city:"mid0",km:Math.round(e.km*2/3),cp:1},{at:e.len*2/3,kind:"gantry",city:"mid1",km:Math.max(1,Math.round(e.km/3)),cp:2},{at:e.len,kind:"gantry",city:"to",final:!0,country:e.country}],e.id==="bxl"&&l.marks.push({at:e.len*.47,kind:"tunnel",len:170}),l.marks.sort((i,s)=>i.at-s.at),l.sched=e.sched.map(i=>({at:i[0]*e.len,kind:i[1]})),l.bridgeNext=l.pos+260,l.entreeNext=l.pos+le(150,450),l.radioNext=13,l.fogNext=le(10,25),l.newsT=l.tour===0&&l.level>0?3.4:0,n.tutorial?(l.tut={step:0,t:0},l.nextSpawn=1e9):Ec(t===0?150:110),Ti("play"),fe("start","level")}function Gf(n){l.level=0,l.tour=0,l.endless=!0,l.perk=n.perk||null,l.d=1,l.legN=0,l.lv={id:"ring",route:"R0",ring:!0,len:1e9,km:0,jam:8,works:10,folk:Bn[0].folk,theme:"bxl"},l.bonus=null,l.score=0,l.continued=!1,l.maxLives=l.lives=l.perk==="life"?4:3,l.cans=n.cans||0,l.cornets=l.perk==="cornet"?1:0,l.roadstars=l.perk==="rocket"?1:0,l.base=l.speed=28.5,Sc(),Io("bxl"),Mc(),l.marks=[{at:l.leg-130,kind:"tunnel",len:180,leg:!0}],l.bridgeNext=l.pos+200,l.entreeNext=l.pos+le(300,600),l.radioNext=10,l.fogNext=le(10,25),l.newsT=0,Ec(110),Ti("play"),fe("start","endless")}var Cx=["bxl","mons","val","liege","ard","anv"];function Ix(){l.legN++,l.d=Math.min(11,1+l.legN),l.base=Math.min(40,26.5+l.d*2);let n=l.legN%6,e=Bn[n];l.lv={...l.lv,folk:e.folk,theme:e.theme,jam:e.jam,works:e.works,id:e.id},Io(Cx[n],l.legN>=6?wt(Object.keys(bs)):null),l.deco=l.deco.filter(t=>t.s<Rt()-5),l.decoNext=Rt()+20,l.marks.push({at:l.leg*(l.legN+1)-130,kind:"tunnel",len:180,leg:!0})}function Hf(n){let e=vs[n];if(l.bonus={kind:n,n:0,len:e.len},l.base=l.speed=e.speed,Sc(),Io(e.theme),l.smoothFrom=-1e9,Mc(),l.marks=[{at:90,kind:"vms",bonus:n}],n==="fr")for(let t=330;t<e.len-120;t+=380)l.marks.push({at:t,kind:"toll",open:Math.floor(Math.random()*4)});l.marks.push({at:e.len,kind:"gantry",final:!0,bonusEnd:!0}),l.bridgeNext=l.pos+200,l.radioNext=1e9,l.newsT=0,Ec(110),Ti("play"),fe("start","bonus")}function aa(n="mons",e){l.bonus=null,l.lv=Bn[1],l.level=1,l.endless=!1,Sc(),Io(n,e),Mc(),l.nextSpawn=l.pos,l.bridgeNext=l.pos+90,Ti("title")}function Ti(n){l.mode=n,fe("mode",n)}function n0(){let n=Qr[l.theme],e=l.decoNext;if(l.decoNext+=le(3.4,7.4),Px(e,6))return;let t=Math.random()<.4,i=!t&&Math.random()<.012?"aire":e0(Object.entries(n.deco)),s=t?-25-le(2,40):10.6+le(0,42);if(i==="aire"?s=14+le(0,4):(i==="house"||i==="tower"||i==="frit")&&(s=t?-32-le(0,26):17+le(0,26)),(i==="turbine"||i==="pylon"||i==="windmill")&&(s+=t?-16:16),i==="frit"&&t||Eo(s,e,i==="tree"||i==="bush"||i==="poplar"||i==="fir"||i==="cow"||i==="hay"?3:9))return;let r={kind:i,x:s,s:e,sc:le(.8,1.25),seed:Math.random()*100,v:Math.random()};if(i==="tower"&&(r.h=le(15,32)),l.deco.push(r),i==="poplar"&&Math.random()<.6)for(let a=1;a<5;a++)Eo(s,e+a*5.5,3)||l.deco.push({kind:i,x:s,s:e+a*5.5,sc:r.sc*le(.92,1.06),seed:r.seed+a,v:r.v})}function i0(n){l.opp.push({lane:Math.floor(Math.random()*3),s:n,spd:-l.speed*le(.75,1),color:wt(ea),van:Math.random()<.2})}function Px(n,e=0){return l.bridges.some(t=>t.kind==="tunnel"&&n>t.s-e&&n<t.s+t.len+e)}function s0(){let n=l.pos+330+20;if(l.bridges.some(t=>t.kind==="entree"?n>t.s-75&&n<t.s+t.len+25:Math.abs(t.s+(t.len||0)/2-n)<45+(t.len||0)/2))return;if(!l.bonus&&Math.random()<.27){l.bridges.push({kind:"vms",s:n,n:Math.random()});return}let e=!l.bonus&&Math.random()<.72?wt(l.lv.folk):null;l.bridges.push({kind:"bridge",s:n,folk:e,fx:le(-3,3)-(e==="dragon"?3.2:1.6)*330/(l.speed*1.05),tag:Math.random()<.3})}var Eo=(n,e,t=1.5)=>n>7&&l.bridges.some(i=>i.kind==="entree"&&e>i.s-St.avant&&e<i.s+i.len&&Math.abs(n-ts(e-i.s))<St.demi+t);function Lx(){let n=l.pos+520+75,e=n-70,t=n+St.len+30,i=l.endless?1e9:l.lv.len*(l.lv.boss?di.at:1)-60;return l.dist+t-l.pos>i?1e9:l.marks.some(s=>{let r=l.pos+s.at-l.dist;return r+(s.len||0)>e&&r<t})||l.bridges.some(s=>s.s+(s.len||0)>e&&s.s<t)?30:(l.bridges.push({kind:"entree",s:n,len:St.len}),le(650,1e3)-l.d*30)}function Nx(n,e,t){let i=Rt()+t*e;return!l.objs.some(s=>s.solid&&!s.ko&&s.type!=="insere"&&s.lane>=n&&s.lane<=3&&(r=>r+s.l>St.devant-7&&r<St.devant+(s.lane===n?28:9))(s.s+(s.spd||0)*e-i))}function Dx(n,e,t){let i=Rt(),s=l.player;if(n.ph==="rampe"){let r=Math.max(n.but-St.devant-i,.1)/Math.max(t,8);if(n.spd=kt((n.but-n.s)/Math.max(r,.05),t*.5,t*1.7),n.s+=n.spd*e,n.x=ts(n.s-n.r.s),n.vise===void 0&&r<St.vise){let a=c=>Nx(c,r,t)&&!sa({duree:6,bande:s.lane,ferme:[c,c===s.lane?2.3:1.2,5]}),o=l.amb&&l.amb.s<i+45||l.boss||l.objs.some(c=>c.type==="speeder"&&!c.ko&&!c.dead&&c.s<i+45)?void 0:[s.lane,2,1].find(a);o===void 0?(n.ph="sage",n.vise=-1,Qe("insere.sage","good")):(n.vise=o,Qe("insere","warn"),Ze("horn2"))}n.ph==="rampe"&&n.s>=n.but&&(n.ph="coupe",n.lane=n.vise,n.hit=n.solid=!0,n.reste=St.tient,n.vmax=l.speed*1.45,n.vf=t*St.frein,Ze("whoosh"))}else if(n.ph==="sage")n.spd=Math.max(t*.22,n.spd-34*e),n.brake=!0,n.s+=n.spd*e,n.x=Math.max(8.7,ts(n.s-n.r.s));else{let r=n.x;if(n.x+=(at[n.lane]-n.x)*Math.min(1,e*6.5),n.vx=(n.x-r)/Math.max(e,.001),n.ph==="coupe")n.reste-=e,n.brake=n.reste<St.tient-.2,n.brake&&(n.cri||(n.cri=!0,Ze("skid")),n.spd=Math.max(n.vf,n.spd-42*e)),n.reste<=0&&(n.ph="file",n.brake=!1);else{let a=l.objs.filter(o=>o!==n&&o.solid&&!o.ko&&o.lane===n.lane&&o.s>n.s&&o.s<n.s+22&&(o.spd||0)<n.spd).sort((o,c)=>o.s-c.s)[0];if(a){let o=[n.lane-1,n.lane+1].find(c=>c>=0&&c<3&&!l.objs.some(u=>u!==n&&u.solid&&u.lane===c&&u.s+u.l>n.s-8&&u.s<n.s+30)&&(Math.abs(c-s.lane)>0||n.s>i+16));o!==void 0?n.lane=o:n.spd=Math.max(a.spd||0,n.spd-40*e)}else n.spd=Math.min(n.vmax,n.spd+14*e)}n.s<i-2&&(n.spd=Math.min(n.spd,t*.6)),!n.note&&(n.ph==="file"||n.s+n.l<i)&&(n.note=!0,Zn(120,"good"),Rr(1),Qe("insere.ok","good")),n.s+=n.spd*e,n.s-l.pos>330&&(n.dead=!0)}}var kf=(n,e)=>pc(l.pos,l.t,l.speed*go[n],e),Ff=20,sa=n=>(yo(l.objs,n?n.duree:Ff),kf(l.gear,n));function r0(n){if(l.bonus)return Fx(n);yo(l.objs,Ff);let e=[0,1,2].map(t=>kf(t));for(let t=0;;t++){let i=l.objs.length,s=[...l.laneEnd],r=kx(n),a=l.objs.slice(i);if(!a.some(Lf)||(yo(l.objs,Ff),e.every((o,c)=>kf(c)<=o)))return r;if(l.objs.length=i,t<5){l.laneEnd=s;continue}return l.objs.push(...a.filter(o=>o.bonus)),l.laneEnd=s,r}}var Nf=n=>!sa({duree:5,bande:l.player.lane,ferme:n===l.player.lane?[n,1.8,4.2]:[n,0,4.2]});function Ux(){let n=l.speed*go[l.gear],e=Rt(),t=l.player.lane,i=[],s=(...r)=>{yo(l.objs,11,...r);let a=pc(l.pos,l.t,n,{duree:11});i=[...vo];let o=pc(l.pos,l.t,n,{duree:11,bande:t});return i.push(...vo),a*2+o};for(let r=0;r<3;r++){let a=s(),o=i.filter(f=>f>1.2);if(!a||!o.length)return;let c=null,u=(f,p,d)=>{let h=p===null?s(f):s(null,f,p),x=-h*20-d;h<a&&(!c||x>c.note)&&(c={o:f,q:p,note:x})};for(let f of l.objs){if(!Lf(f)||f.type==="insere")continue;let p=Zm(f,e,n),d=f.s-l.pos;if(!(!p||d<40||!o.some(h=>p[1]*ln>=h-1&&p[0]*ln<=h+1.5)))if(f.spd>0&&!f.jam&&!f.drop){if(f.type!=="convoi")for(let h of[1.15,1.35,.85,1.6])u(f,Math.min(f.spd*h,n*.8),Math.abs(h-1)*4);d>330&&u(f,null,0)}else d>330||f.type==="boar"&&!f.moving?u(f,null,0):d>70&&(f.type==="chou"||f.type==="hole"||f.type==="ice")&&u(f,null,6)}if(!c)return;c.q===null?c.o.dead=!0:(c.o.v0=c.q,(c.o.free||c.q<c.o.spd)&&(c.o.spd=c.q)),l.objs=l.objs.filter(f=>!f.dead&&!(f.parent&&f.parent.dead))}}function kx(n){if(l.bossDone||l.lv.boss&&l.dist+n>l.lv.len*di.at)return 12;let e=l.d,t=l.speed,i=l.lv,s=Rt(),r=s+n,a=l.endless?.3+.5*Ro():(l.dist+n)/i.len,o=a<.2?1.35:a>.86?.78:1-(a-.2)*.28,c=(le(27,38)-Math.min(4,e*.6)+(e===0?9:0))*o;if(l.dist+n>i.len-45)return c;let u=b=>s+n*(1-b/t);if(l.bridges.some(b=>b.kind==="entree"&&r>b.s+St.ou+St.vide[0]&&r<b.s+St.ou+St.vide[1]))return gc(wt([0,1,2]),r,3),16;let f=b=>r>l.laneEnd[b]+20,p=(b,M=5)=>{l.laneEnd[b]=r+M},d=Ei([0,1,2].filter(f)),h=Math.max(0,[0,1,2].filter(f).length-1),x=To,y=i.id==="ard"||l.tour>0,g=e0([["traffic",28],["hole",16],["works",i.works],["acc",6],["truck",9],["panne",5],["jam",e>0?i.jam:3],["frite",(l.perk==="cornet"?17:12)+Math.min(8,e*1.6)],["gaufre",5],["roadstar",3.5],["cam",x("cam")?5:0],["amb",l.amb||Df()||l.mode!=="play"||!Nf(l.player.lane===3?2:l.player.lane)?0:e>0?6:3],["pepe",x("pepe")?5:0],["tracteur",x("tracteur")?4:0],["speeder",x("speeder")&&l.mode==="play"&&!l.amb&&!Df()?13:0],["caravan",x("caravan")?5:0],["choux",x("choux")?4:0],["convoi",x("convoi")?4:0],["boar",x("boar")&&y?5:0],["ice",x("ice")&&y?6:0],["praline",x("praline")?3:0],["speculoos",x("speculoos")?3:0],["pistolet",x("pistolet")?l.lives<l.maxLives?2.4:.8:0],["mayo",x("mayo")&&!l.mayo?3:0]]);l.sched.length&&l.dist+n*.2>=l.sched[0].at&&!(l.sched[0].kind==="amb"&&(l.amb||Df()||l.mode!=="play"||!Nf(l.player.lane===3?2:l.player.lane)))&&(g=l.sched.shift().kind);let m=b=>(l.objs.push(b),b),v=(b,M,E,C,_,R)=>{m({type:b,lane:M,x:at[M],s:u(E),w:C,l:_,spd:E,v0:E,hit:!0,solid:!0,seed:Math.random(),...R}),p(M,_+2)},T=(b,M)=>m({type:b,lane:M,x:at[M],s:r,w:1.9,l:1.9,spd:0,bonus:!0,seed:Math.random()});switch(g){case"pepe":{let b=d.find(M=>M<2);b!==void 0&&h>0&&v("pepe",b,t*.24,2,3.4);break}case"tracteur":f(3)&&v("tracteur",3,t*.16,2.3,4.2);break;case"speeder":{let b=l.player.lane,M=[...Ei([b-1,b+1]),...Ei([0,1,2,3])].find(E=>E>=0&&E<=3&&E!==b&&a0(E,45)&&Nf(E));if(M===void 0)break;m({type:"speeder",lane:M,x:at[M],s:s-Ar.back,w:2,l:3.6,spd:0,hit:!1,solid:!0,free:!0,warn:Ar.warn,wait:1.5,color:wt(["#16181d","#262a33","#4a0f12"])}),Ze("horn2"),l.grease<=0&&Ms("hog","warn");break}case"caravan":{let b=d[0];b!==void 0&&h>0&&(v("caravan",b,t*.38,2.2,9,{free:!0,ph:Math.random()*6,color:wt(["#9aa3b0","#f2f2ee","#2f74c4"])}),c+=4);break}case"choux":{let b=d.find(M=>M>0);b!==void 0&&h>0&&(v("truck",b,t*.42,2.5,11,{choux:7,drop:0,color:"#3f9a5d"}),c+=8);break}case"convoi":{if(!f(0)||!f(1)||!f(2))break;let b=t*.3,M=u(b),E=m({type:"convoi",lane:1,x:0,s:M,w:5.4,l:14,spd:b,v0:b,hit:!0,solid:!0,free:!0});m({type:"ghost",lane:2,x:at[2],s:M,w:0,l:14,spd:b,hit:!1,solid:!0,free:!0,parent:E}),p(1,18),p(2,18),c+=14;break}case"boar":m({type:"boar",lane:-1,x:11,s:r,w:1.7,l:1.4,spd:0,hit:!0,free:!0,dir:-1});break;case"ice":Ei([0,1,2,3].filter(f)).slice(0,Math.random()<.5?2:1).forEach(b=>{m({type:"ice",lane:b,x:at[b],s:r,w:3,l:7,spd:0,hit:!0}),p(b,7)});break;case"frite":case"gaufre":case"roadstar":case"praline":case"speculoos":case"pistolet":case"mayo":{let b=wt([0,1,2,3]);f(b)&&(T(g,b),p(b,1)),c*=.72;break}case"traffic":{let b=Math.min(h,Math.random()<.3+e*.05?2:1);d.slice(0,b).forEach(M=>{let E=t*le(.42,.62);bc(M,u(E)+le(0,3),E),p(M)});break}case"hole":{let b=Math.random()<.35+e*.04?2:1,M=0;for(let E of Ei([0,1,2,3].filter(f)).slice(0,b)){if(E<3){if(M>=h)continue;M++}m({type:"hole",lane:E,x:at[E]+le(-.5,.5),s:r,w:2.3,l:2.2,spd:0,hit:!0,seed:Math.random()*10}),p(E,3)}break}case"works":{let b=d[0],M=le(30,46);b!==void 0&&h>0&&(m({type:"works",lane:b,x:at[b],s:r,w:3.3,l:M,spd:0,hit:!0,solid:!0,seed:Math.random()}),p(b,M),c+=M*.35);break}case"acc":{let b=d[0];b!==void 0&&h>0&&(m({type:"acc",lane:b,x:at[b],s:r,w:3.4,l:8.5,spd:0,hit:!0,solid:!0,c1:wt(ea),c2:wt(ea)}),p(b,9));break}case"truck":{let b=d.find(M=>M>0);b!==void 0&&h>0&&(v("truck",b,t*le(.38,.5),2.5,11,{color:wt(["#d9423f","#2f74c4","#eeb43a","#3f9a5d"])}),c+=5);break}case"panne":f(3)&&(m({type:"panne",lane:3,x:at[3],s:r,w:2,l:3.4,spd:0,hit:!0,color:wt(ea)}),p(3));break;case"jam":{if(!f(0)||!f(1)||!f(2))break;let b=3+Math.min(3,Math.floor(e/2)),M=t*.14;for(let E=0;E<b;E++)[0,1,2].forEach(C=>bc(C,u(M)+E*6.2+le(0,1),M,!0));[0,1,2].forEach(E=>p(E,b*6.2)),x("cam")&&Math.random()<.55&&!Eo(9.6,r+b*3.5)&&m({type:"police",lane:-1,x:9.6,s:r+b*3.5,w:2,l:3.4,spd:0}),Eo(8.8,r-45)||m({type:"jamsign",lane:-1,x:8.8,s:r-45,w:1,l:.2,spd:0}),l.laneEnd[3]<r&&gc(3,r,6),c+=b*6.2+14;break}case"cam":!l.objs.some(b=>b.type==="cam")&&!Eo(8.6,r)&&m({type:"cam",lane:-1,x:8.6,s:r,w:1,l:.5,spd:0}),c*=.8;break;case"amb":{let b=l.player.lane===3?2:l.player.lane;l.amb={lane:b,x:at[b],s:0,w:2.2,l:6,warn:2,passed:!1},c*=.8;break}}if(g!=="jam"&&Math.random()<.5){let b=Ei([0,1,2,2,1,0,3].filter(M=>l.laneEnd[M]<r));b.length&&gc(b[0],r+2,Math.min(7,Math.floor((c-4)/4.2)),b)}return c}var Df=()=>l.objs.some(n=>!n.ko&&!n.dead&&(n.type==="speeder"||n.type==="insere"&&(n.ph==="rampe"||n.ph==="coupe")))||l.bridges.some(n=>n.kind==="entree"&&!n.fait&&n.s+St.ou-Rt()<wi()*8);function a0(n,e,t){let i=Rt();return!l.objs.some(s=>s!==t&&s.solid&&s.lane===n&&s.s<i+e&&s.s+s.l>i-16)}function gc(n,e,t,i){let s=i&&Math.random()<.3?kt(n+wt([-1,1]),0,2):n;l.laneEnd[s]>=e&&(s=n);for(let r=0;r<t;r++){let a=r<t/2?n:s;l.objs.push({type:"cub",lane:a,x:at[a],s:e+r*4.2,w:2,l:1.4,spd:0,bonus:!0,seed:r})}}function Fx(n){let e=l.bonus,t=vs[e.kind],i=l.speed,s=Rt(),r=s+n,a=l.dist+n,o=le(30,44);if(a>e.len-40)return o;if(l.marks.concat(l.bridges).some(f=>f.kind==="toll"&&(f.at!==void 0?Math.abs(a-f.at):Math.abs(r-f.s))<44))return 20;let c=f=>s+n*(1-f/i),u=(f,p,d)=>l.objs.push({type:"item",item:t.item,lane:f,x:at[f],s:p,w:2,l:1.8,spd:0,bonus:!0,seed:d});if(Math.random()<.55){let f=Math.random()<.45,p=Math.floor(Math.random()*4);for(let d=0;d<6;d++)f&&d%2===0&&d&&(p=kt(p+wt([-1,1]),0,3)),u(p,r+d*6,d);o+=30}else e.kind==="nl"?Ei([0,1,2,3]).slice(0,Math.random()<.4?2:1).forEach(f=>{let p=le(4,7);l.objs.push({type:"velo",lane:f,x:at[f]+le(-.6,.6),s:c(p),w:1,l:1.8,spd:p,hit:!0,free:!0,seed:Math.random()*9,color:wt(["#ff7a1a","#2f74c4","#e8413a","#3f9a5d"])})}):(Ei([0,1,2]).slice(0,Math.random()<.35?2:1).forEach(f=>{if(e.kind==="de"&&f>0&&Math.random()<.5){let p=i*.3;l.objs.push({type:"truck",lane:f,x:at[f],s:c(p),w:2.5,l:11,spd:p,v0:p,hit:!0,solid:!0,color:wt(["#d9423f","#2f74c4","#eeb43a"])})}else{let p=i*le(.35,.5);bc(f,c(p),p)}}),u(Math.floor(Math.random()*4),r+18,0));return o}function bc(n,e,t,i){l.objs.push({type:"car",lane:n,x:at[n],s:e,w:2,l:3.4,spd:t,v0:t,color:wt(ea),v:Math.floor(Math.random()*4),hit:!0,solid:!0,jam:i})}function mc(n){let e=l.player,t=Rt();return Math.abs(e.x-n.x)<(2+n.w)/2-.4&&n.s<t+3.2-.5&&n.s+n.l>t+.5}function Rr(n){l.bonus||(l.multP+=n,l.multP>=6&&l.mult<5&&(l.multP-=6,l.mult++,l.st.mult=Math.max(l.st.mult,l.mult),Ze("mult",l.mult),fe("mult",l.mult),l.mult===5&&Ms("mult5","good")),l.multP=Math.min(l.multP,6))}var Zn=(n,e)=>{let t=Math.round(n*l.mult);l.score+=t,Di("+"+t,e)},Mo=n=>{l.score=Math.max(0,l.score-n)};function Ms(n,e){l.st.said[n]||(l.st.said[n]=1,Qe("say."+n,e))}function oa(n,e){let t=n.x>l.player.x+.3?1:n.x<l.player.x-.3?-1:wt([-1,1]);n.ko={vx:t*le(5,10),vy:e?3:le(5,9),y:0,r:0,vr:t*le(3,8),t:0},n.hit=!1,n.solid=!1}var Vf={car:1,pepe:1,panne:1,chou:1,bcone:1,baril:1,velo:0,speeder:1,insere:1};function Of(n,e){let t=l.player;if(!(t.inv>0||l.fly>0||l.star>0)){if(l.nearC=null,fe("impact",n),e&&Vf[n]&&oa(e),l.bonus){let i=Math.min(3,l.bonus.n);l.bonus.n-=i,t.inv=1.2,l.shake=.4,l.drag=.6,Qe("crash."+n,"bad"),i&&Di("\u2212"+i,"bad"),Ze("crash",.6),fe("vib",[120,50,120]);return}if(l.mult=1,l.multP=0,fe("mult",1),(l.slowOn||l.mayo)&&(l.slow=0,l.slowOn=!1,l.mayo=0,fe("lost")),l.cornets>0){l.cornets--,t.inv=1.4,l.shake=.3,fe("skills"),Qe("shield","gold"),Ze("shield"),fe("burst",t.x,1,12,"fries",26),fe("vib",80);return}l.st.crash++,l.st.cpCrash++,l.lives--,t.inv=2,l.shake=.55,l.stop=.09,l.drag=1,Qe("crash."+n,"bad"),Ze(n==="hole"?"thump":"crash",1),fe("burst",t.x,1,10+3.4,"spark",26),fe("vib",[220,70,260]),l.lives<=0&&zx()}}var o0={car:1,pepe:1,speeder:1,insere:1},l0=(n,e)=>e>=0&&e<=3&&!l.objs.some(t=>t!==n&&!t.ko&&!t.bonus&&(t.solid||t.hit)&&t.lane===e&&t.s<n.s+n.l+9&&t.s+t.l>n.s-5);function Jm(n,e){let t=l.player,i=n.lane+e,s=n.s-l.pos;if(fe("burst",t.x+e,.8,Math.max(s,10)+1.4,"spark",16),Ze("flanc"),fe("vib",45),l.shake=Math.max(l.shake,.16),n.type==="speeder"||n.type==="insere"){n.skid={t:0,r:0,dir:e},n.hit=n.solid=!1,n.warn=0,n.vise=-1,n.note=!0,Zn(200,"gold"),Rr(1),Qe("pousse.fou","gold"),Ze("skid");return}if(!l0(n,i)){oa(n),n.ko.vx=e*le(6,9),Qe("pousse.out","good");return}let r=1+n.w/2-.35;n.x=e>0?Math.max(n.x,t.x+r):Math.min(n.x,t.x-r),n.lane=i,n.cote=e,n.pousse=.7,n.choc=1,n.jam=!1,n.spd*=.9,Qe("pousse","good")}function Po(){if(l.mode!=="play"||l.bonus||l.cans<1||l.canT>0||l.fly>0)return!1;let n=l.player;l.cans--,l.canT=tn.pause,l.jets.push({x:n.x+(l.cans%2?.5:-.5),but:n.x,s:Rt()+2.6,y:1.5,vy:4.6,r:le(0,6)}),Ze("lancer"),fe("canette",l.cans);let e=l.objs.find(t=>t.type==="police"&&!t.pv&&t.s>Rt()&&t.s<Rt()+75);return e&&(e.pv=!0,Mo(tn.pv),Di("\u2212"+tn.pv,"bad"),Qe("canette.pv","bad")),!0}var Km={truck:1,caravan:1,tracteur:1};function Ox(n,e){if(l.canT=Math.max(0,l.canT-n),!l.jets.length)return;let t=l.player;for(let i of l.jets){i.s+=(e+tn.vite)*n,i.vy-=8.4*n,i.y+=i.vy*n,i.r+=n*15,i.x+=(i.but-i.x)*Math.min(1,n*6);let s=i.s-l.pos,r=l.boss,a=c=>{i.fini=!0,fe("burst",i.x,Math.max(.4,i.y),s,"mousse",c?16:7),Ze("cling",c)};if(r&&r.st!=="dead"&&s-10>=r.off-.5&&Math.abs(i.x-r.x)<3.5){if(a(1),r.cans=(r.cans||0)+1,r.cans%tn.lourd===0){if(vc(1,i.x),l.mode!=="play")return}else Di(r.cans%tn.lourd+"/"+tn.lourd,"gold");continue}let o=l.objs.find(c=>c.hit&&!c.bonus&&!c.ko&&(c.solid||c.type==="panne")&&i.s>c.s-.6&&i.s<c.s+c.l&&Math.abs(i.x-c.x)<c.w/2+.5);if(o){if(a(1),fe("vib",25),o.type==="speeder"||o.type==="insere"){o.skid={t:0,r:0,dir:o.lane>=2?1:-1},o.hit=o.solid=!1,o.warn=0,o.vise=-1,o.note=!0,Zn(200,"gold"),Rr(1),Qe("pousse.fou","gold"),Ze("skid");continue}if(Km[o.type]){if(o.cans=(o.cans||0)+1,o.cans<tn.lourd){Di(o.cans+"/"+tn.lourd,"gold");continue}}else if(!o0[o.type]){Qe("canette.non","warn");continue}let c=[-1,1].sort((u,f)=>(o.lane+u===t.lane)-(o.lane+f===t.lane)||Math.random()-.5).find(u=>o.lane+u!==t.lane&&l0(o,o.lane+u));c===void 0||o.free&&Km[o.type]||o.type==="tracteur"?(oa(o),Qe("pousse.out","good")):(o.lane+=c,o.choc=1,o.jam=!1,o.cans=0,Qe("canette.ok","good")),Zn(50,"good")}else i.y<.12&&a(0)}l.jets=l.jets.filter(i=>!i.fini)}function zx(){l.mode="dying",fe("dying")}function Wf(){l.continued=!0,l.lives=1,l.player.inv=3,l.drag=0,l.shake=0,l.objs=l.objs.filter(n=>n.s-l.pos>110||!n.hit),l.amb=null,l.boss&&(l.boss.off=Math.max(l.boss.off,So)),Ti("play")}function Ai(n){if(l.mode!=="play")return;if(l.lock>0){l.buf=n;return}let e=l.player,t=kt(e.lane+n,0,3),i=e.lane;if(t===i)return;e.lane=t,Ze("lane",t===3);let s=Rt()+3.2,r=wi(),a=l.objs.find(o=>o.hit&&!o.bonus&&o.type!=="ice"&&Math.abs(o.x-at[i])<1.8&&o.s>s-.5&&o.s-s<(r-(o.spd||0))*.36+1);a&&!l.fly&&l.star<=0&&(l.nearC={o:a,t:.5}),l.tut&&Ao(n>0?"right":"left")}function is(n){if(l.mode!=="play")return;let e=kt(l.gear+n,0,2);e!==l.gear&&(l.gear=e,Ze("gear",e)),l.tut&&n>0&&Ao("up"),l.tut&&n<0&&Ao("down")}function wc(){if(l.mode!=="play"||l.cornets<3)return!1;l.cornets-=3;let n=0;for(let e of l.objs){let t=e.s-l.pos;t+e.l>2&&t<150&&e.hit&&(fe("burst",e.x,1.2,t+e.l/2,"fries",14),oa(e),e.ko.vy+=4,Vf[e.type]||(e.gone=!0),n++)}return l.objs=l.objs.filter(e=>!e.gone),l.amb&&l.amb.warn<=0&&(l.amb=null),l.shake=.35,l.flash=.2,Zn(n*40,"gold"),l.boss&&l.boss.st!=="dead"&&(vc(2),l.mode!=="play")||(fe("burst",l.player.x,2,14,"fries",60),fe("skills"),Qe("storm","gold"),Ze("storm"),fe("vib",[60,40,60,40,120])),!0}function Lo(){return l.mode!=="play"||l.roadstars<1||l.fly>0?!1:(l.roadstars--,l.flyMax=l.fly=l.perk==="rocket"?5.4:3.8,Qe("fly","gold"),Ze("rocket"),fe("skills"),fe("vib",150),!0)}var Tc=()=>!l.bonus&&!l.tut&&To("speeder");function Ac(){if(l.mode!=="play"||!Tc()||l.grease>0||l.fly>0)return!1;let n=l.player,e=Rt();l.grease=na.wait;for(let t=Math.max(0,n.lane-1);t<=Math.min(3,n.lane+1);t++)l.objs.push({type:"grease",lane:t,x:at[t],s:e-na.len-.4,w:3,l:na.len,spd:0,seed:Math.random()});return Ze("grease"),fe("burst",n.x,.7,10-.6,"fat",34),fe("vib",45),l.amb&&l.amb.s<e&&Qe("grease.amb","warn"),!0}function Bx(n){let e=l.player;n.skid={t:0,r:0,dir:n.lane<e.lane?-1:n.lane>e.lane?1:wt([-1,1])},n.hit=!1,n.solid=!1,n.warn=0,l.st.grease++,Zn(250,"gold"),Rr(2),Qe("grease.hit","gold"),Ze("skid"),fe("grease"),fe("vib",[40,40,110])}function Qm(n,e,t){let i=n.skid;i.t+=e,i.r+=i.dir*(5+i.t*9)*e,n.s+=(t+17)*e,i.t>.3&&(n.x+=i.dir*(i.t-.3)*13*e);let s=l.objs.find(a=>a!==n&&a.hit&&a.solid&&Math.abs(a.x-n.x)<(2+a.w)/2&&a.s<n.s+n.l&&a.s+a.l>n.s&&n.s>Rt());if(!s&&i.t<1.15&&Math.abs(n.x)<7.2){Math.random()<e*40&&fe("burst",n.x,.3,n.s-l.pos,"dust",1);return}s&&Vf[s.type]&&oa(s),n.ko={vx:i.dir*8,vy:9.5,y:0,r:i.r,vr:i.dir*9,t:0};let r=n.s-l.pos;Ze("crash",.6),fe("burst",n.x,1,r,"spark",22),fe("burst",n.x,1,r,"smoke",6),fe("burst",n.x,1.2,r,"fat",12)}var ia=["right","left","up","down","cub"];function Ao(n){if(ia[l.tut.step]===n){if(l.tut.step++,l.tut.t=0,Ze("good"),ia[l.tut.step]==="cub"){let e=Rt();[0,1,2].forEach(t=>gc(t,e+45+t*24,5)),l.tut.need=l.st.cub+5}l.tut.step>=ia.length?(l.tut=null,fe("tut","done"),Gx()):fe("tut",ia[l.tut.step])}}function Gx(){l.objs=l.objs.filter(n=>n.s<l.pos+100),Ec(130)}function Rc(n,e){for(l.t+=n,l.pos+=e*n;l.pos+330+20>=l.decoNext;)n0();l.pos>=l.oppNext&&(i0(l.pos+330+10),l.oppNext=l.pos+le(8,30));for(let s of l.opp)s.s+=s.spd*n;let t=l.pos-16;l.opp=l.opp.filter(s=>s.s>t),l.deco=l.deco.filter(s=>s.s>t-6),l.bridges=l.bridges.filter(s=>s.s+(s.len||0)>t-8);for(let s of l.bridges)s.folk&&(s.fx+=(s.folk==="dragon"?3.2:1.6)*n);let i=l.objs.filter(s=>s.solid);for(let s of l.objs){if(s.ko){let r=s.ko;r.t+=n,r.vy-=22*n,r.y+=r.vy*n,r.y<0&&(r.y=0,r.vy*=-.35,r.vx*=.6,r.vr*=.5),s.x+=r.vx*n,r.r+=r.vr*n,s.s+=e*.55*Math.max(0,1-r.t)*n,r.t>2.2&&(s.dead=!0);continue}if(!s.free&&(s.spd>0||s.v0)){if(!s.jam){let r=null;for(let o of i){if(o===s||o.lane!==s.lane||o.s<=s.s)continue;o.s-(s.s+s.l)<13&&o.spd<s.v0&&(!r||o.s<r.s)&&(r=o)}let a=l.amb&&l.amb.warn<=0&&l.amb.lane===s.lane&&s.s>l.amb.s&&s.s-l.amb.s<50;if(r||a){let o=!1;if(s.type==="car"&&(a||s.s-l.pos>70))for(let c of Ei([s.lane-1,s.lane+1])){if(c<0||c>2||i.some(p=>p!==s&&p.lane===c&&p.s<s.s+s.l+15&&p.s+p.l>s.s-11))continue;let u=s.lane,f=l.bonus||l.mode!=="play"?99:sa();if(s.lane=c,f<99&&sa()>f){s.lane=u;continue}s.blink=c>u?1:-1,o=!0;break}!o&&r&&(s.spd=Math.max(r.spd,s.spd-26*n),s.brake=!0)}else s.spd=Math.min(s.v0,s.spd+8*n),s.brake=!1;s.x+=(at[s.lane]-s.x)*Math.min(1,n*(s.choc?6:2.6))}s.s+=s.spd*n}}}var So=18;function Hx(){let n=Rt(),e=n+60,t=wi()*di.ravito,i=Ei(["pistolet","pistolet","pistolet","frite","frite","frite","frite","roadstar","roadstar","gaufre","gaufre"]);l.bossDist=l.dist,l.ravito={s0:n,end:e+t+4},l.objs=l.objs.filter(s=>s.s<n+90||s.bonus),i.forEach((s,r)=>{let a=r%2?wt([0,1]):wt([1,2]);l.objs.push({type:s,lane:a,x:at[a],s:e+(r+.5)*t/i.length,w:1.9,l:1.9,spd:0,bonus:!0,seed:Math.random()})});for(let s=0;s<t/6;s++){let r=Math.round(1+1.2*Math.sin(s*.42));l.objs.push({type:"cub",lane:r,x:at[r],s:e+s*6,w:2,l:1.4,spd:0,bonus:!0,seed:s})}l.deco=l.deco.filter(s=>!(s.x>9&&s.x<26&&s.s>e));for(let s of[.12,.45,.8])l.deco.push({kind:"frit",x:15,s:e+t*s,sc:1,seed:0,v:0});l.deco.sort((s,r)=>s.s-r.s),Qe("ravito","gold"),Ze("checkpoint"),fe("ravito"),fe("vib",[40,40,40])}function Vx(){l.boss={off:330,x:0,tx:0,hp:di.hp,max:di.hp,st:"arrive",t:0,atk:1.6,chargeNext:2.5,moveT:2.4,hitT:0,beep:0,splats:[]},l.objs=l.objs.filter(n=>n.s-l.pos<70),l.amb=null,l.tir=1.6,l.shots=[],Qe("canon","gold"),fe("boss","start"),fe("vib",[200,100,200,100,400])}var Wx=(n,e)=>Math.abs(at[n]-e)<3;function Xx(){let n=l.boss,e=Rt(),t=[0,1,2,3].filter(i=>Wx(i,n.tx));Ei(t).slice(0,Math.random()<.3+(1-n.hp/n.max)*.35?2:1).forEach(i=>{let s=wt(["bcone","bcone","hole","baril"]),r=e+n.off-1.5,a=wi()*.66;l.objs.push({type:s,lane:i,x:at[i]+le(-.4,.4),s:r,w:s==="hole"?2.3:1.5,l:s==="hole"?2.2:1,spd:a,drop:!0,free:!0,hit:!0,seed:Math.random()*10})}),Ze("drop")}function vc(n,e){let t=l.boss;!t||t.st==="dead"||(t.hp=Math.max(0,t.hp-n),t.hitT=.3,l.shake=Math.max(l.shake,.14),l.score+=150*l.mult,t.splats.push({x:kt((e===void 0?t.x:e)-t.x+le(-.5,.5),-2.2,2.2),y:le(1.9,4.5),r:le(.75,1.2),a:le(0,6)}),fe("burst",t.x,3,t.off+10,"spark",14),fe("burst",t.x,3,t.off+10,"caramel",14),Ze("bosshit"),fe("vib",50),Di(t.max-t.hp+"/"+t.max,"gold"),t.hp<=0?$x():n>1?Qe("boss.storm","gold"):t.hp===5&&Qe("boss.half","gold"))}function qx(n,e){let t=l.boss,i=l.player,s=Rt(),r=1-t.hp/t.max,a=l.tour*.25;switch(t.t+=n,t.hitT=Math.max(0,t.hitT-n),t.st){case"arrive":t.off+=(So-t.off)*Math.min(1,n*2),t.off<So+3&&(t.st="fight");break;case"fight":t.moveT-=n,t.moveT<=0&&(t.moveT=le(1.5,2.5)-r*.5-a,t.tx=wt(Wm.filter(o=>o!==t.tx))),t.atk-=n,t.atk<=0&&(t.atk=le(1.1,1.7)-r*.35-a,Xx()),t.hp<=t.max*.6&&(t.chargeNext-=n,t.chargeNext<=0&&(t.st="warn",t.warn=1.3,t.tx=t.x,Qe("boss.back","bad")));break;case"warn":t.warn-=n,t.beep-=n,t.beep<=0&&(t.beep=.22,Ze("beep")),t.warn<=0&&(t.st="charge",t.rammed=!1);break;case"charge":t.off-=40*n,t.off<=1.5&&(t.st="back");break;case"back":t.off+=26*n,t.off>=So&&(t.off=So,t.st="fight",t.chargeNext=le(6,8)-a*4);break}t.x+=(t.tx-t.x)*Math.min(1,n*1.6),l.tir-=n,l.tir<=0&&t.off<60&&(l.tir=di.tir,l.recul=1,l.shots.push({x:i.x,y:2.1+i.lift*5.4,d:3,t:0}),Ze("canon"));for(let o of l.shots)if(o.t+=n,o.d+=36*n,o.d>=t.off-.5&&!o.fini)if(Math.abs(o.x-t.x)<3.5){if(o.fini=!0,vc(1,o.x),l.mode!=="play")return}else o.d>t.off+40&&(o.fini=!0);l.shots=l.shots.filter(o=>!o.fini),t.off<3&&!t.rammed&&Math.abs(i.x-t.x)<3.9&&l.fly<=0&&(t.rammed=!0,l.star>0?(vc(2),l.mode==="play"&&Qe("boss.star","gold")):Of("boss"))}function _o(n){let e=l.boss,t=e.off+10,i=e.x+le(-2,2)*Math.min(1,n+.3);l.shake=Math.max(l.shake,.5*n),Ze("boom",n),fe("burst",i,le(2,4.5),t+le(0,3),"fire",30*n),fe("burst",i,3.5,t+1,"smoke",14*n),fe("burst",i,3,t,"spark",30*n),fe("burst",i,3,t,"caramel",24*n),fe("boum",i,3.2,t,n)}var wo=[[0,()=>{_o(1.4),fe("burst",l.boss.x,5,l.boss.off+10,"confetti",110),fe("vib",[100,50,100,50,500])}],[.3,()=>Ze("derape")],[.45,()=>_o(.8)],[1,()=>_o(.9)],[1.55,()=>_o(.6)],[2.45,()=>{Ze("porte"),fe("vib",30)}],[3.35,()=>Ze("porte",1)],[4.3,()=>{Ze("canette"),fe("mousse"),fe("vib",40)}],[4.75,()=>Qe("fin.sante","gold")],[5.35,()=>Ze("glou")],[6.5,()=>_o(.7)],[di.fin,()=>{l.dist=l.lv.len,Ti("leveldone")}]];function $x(){let n=l.player,e=5e3*(1+l.tour),t=wi();l.score+=e,l.boss.st="dead",l.flash=.45,l.shake=.8,l.objs=l.objs.filter(i=>i.ko),l.shots=[],l.jets=[],l.star=0,l.fly=0,l.slow=0,l.slowOn=!1,l.mayo=0,l.ts=1,l.drag=0,l.bau=0,l.lock=0,l.buf=null,l.nearC=null,l.fog=0,l.fogT=0,n.inv=0,n.hop=0,l.bridges=l.bridges.filter(i=>i.s<Rt()-4),l.marks=[],c0({at:l.dist+t*di.stop/2+11,kind:"gantry",city:"to",final:!0,country:l.lv.country}),l.fin={t:0,v0:t,v:t,yaw:0,ev:0,stop:.16},Ti("finale"),fe("boss","dead"),Qe("boss.dead","gold",{n:e})}var Yx=n=>n*n*(3-2*n);function jx(n){let e=l.fin,t=l.boss,i=l.player;if(l.flash=Math.max(0,l.flash-n),l.shake=Math.max(0,l.shake-n),e.stop>0){e.stop-=n;return}e.t+=n;let s=e.t,r=kt((s-.15)/(di.stop-.1),0,1);for(e.v=e.v0*Math.max(0,1-s/di.stop),Rc(n,e.v),e.yaw=r<.2?-.34*Math.sin(r/.2*Math.PI):2.62*Yx((r-.2)/.8),i.x+=(.7-i.x)*Math.min(1,n*1.9),i.vx=0,i.lift=Math.max(0,i.lift-n*2),t.x+=(-2.3-t.x)*Math.min(1,n*1.4),t.off+=(17-t.off)*Math.min(1,n*1.4),e.v>4&&r>.15&&Math.random()<n*50&&fe("burst",i.x+le(-1.4,1.4),.3,10+le(-1,3),"dust",2);e.ev<wo.length&&s>=wo[e.ev][0];)wo[e.ev++][1]()}function No(){let n=l.fin;l.mode==="finale"&&n.t>3.6&&n.ev<wo.length&&(n.ev=wo.length-1,n.t=di.fin)}function Zx(n){let e=l.st.cpCrash===0;l.st.cpCrash=0,e&&Zn(250,"good"),Qe(e?"cp.clean":"cp.pass",e?"good":"info",{city:n.city}),Ze("checkpoint"),fe("checkpoint"),n.cp===2&&(l.st.holes===0?Ms("noholes","good"):l.st.crash===0&&Ms("clean","good"))}function c0(n){let e=Rt()+(n.at-l.dist),t={...n,s:e};n.kind==="tunnel"?(l.bridges=l.bridges.filter(i=>i.s+10<e-20||i.s>e+n.len+25),l.deco=l.deco.filter(i=>i.s<e-6||i.s>e+n.len+6)):l.bridges=l.bridges.filter(i=>i.kind==="tunnel"||Math.abs(i.s-e)>30),n.final&&(n.country||n.bonusEnd)&&(l.smoothFrom=Math.min(l.smoothFrom,e-40)),l.bridges.push(t)}function u0(n){let e=l.player,t=l.lv,i=l.bonus,s=i?i.len:t.len,r=Ro();if(l.stop>0){l.stop-=n;return}i||(l.speed=l.base*(1+.1*r+(!l.endless&&r>.86?.06:0))),!i&&t.boss&&!l.bossDone&&r>=di.at&&(l.bossDone=!0,Hx()),l.ravito&&Rt()>l.ravito.end&&(l.ravito=null,Vx());let a=!!(l.ravito||l.boss);l.drag=Math.max(0,l.drag-n*.85);let o=wi();Rc(n,o);let c=Rt(),u=e.x;if(l.lock>0&&(l.lock=Math.max(0,l.lock-n),l.lock===0&&l.buf)){let h=l.buf;l.buf=null,Ai(h)}if(e.x+=(at[e.lane]-e.x)*Math.min(1,n*(l.lock>0?6:13)),e.vx+=((e.x-u)/Math.max(n,.001)-e.vx)*Math.min(1,n*18),e.inv=Math.max(0,e.inv-n),e.hop=Math.max(0,e.hop-n*2.4),l.fly>0&&(l.fly-=n,l.fly<=0&&(l.fly=0,e.inv=Math.max(e.inv,.9),Ze("land"),fe("burst",e.x,.2,10+1.5,"dust",16))),e.lift+=((l.fly>.25?1:0)-e.lift)*Math.min(1,n*6),l.shake=Math.max(0,l.shake-n),l.flash=Math.max(0,l.flash-n),l.recul=Math.max(0,l.recul-n*5),l.tut||(l.dist+=o*n),a&&(l.dist=Math.min(l.dist,l.bossDist)),l.tut||(l.score+=o*n*(1+l.d*.2)*Vm[l.gear]*(i?.5:l.mult)),l.gear===2&&!i&&(l.st.fast+=o*n),l.nearC&&(l.nearC.t-=n,l.nearC.t<=0&&(l.nearC=null,l.st.near++,Zn(60,"near"),Rr(2),Ze("near"),fe("near"),l.st.near===5&&Ms("near5","good"))),l.boss&&qx(n,o),l.mode!=="play")return;for(;l.marks.length&&l.marks[0].at-l.dist<=345;)c0(l.marks.shift());l.pos>=l.nextSpawn&&(l.nextSpawn=l.pos+r0(520)),!i&&!a&&!l.tut&&(l.veille-=n)<=0&&(l.veille=.25,Ux()),l.pos>=l.bridgeNext&&l.dist<s-330-60&&!a&&(s0(),l.bridgeNext=l.pos+le(170,300)),l.pos>=l.entreeNext&&!i&&!a&&!l.tut&&To("entree")&&(l.entreeNext=l.pos+Lx()),l.tunnel=0;for(let h of l.bridges){if(h.kind==="entree"&&!h.fait&&!a&&h.s+St.ou-St.devant-c<=o*St.duree){h.fait=!0;let x=h.s+St.ou,y=Math.max(h.s-St.avant+4,x-o*.95*St.duree);x>c+St.devant&&l.objs.push({type:"insere",ph:"rampe",r:h,but:x,lane:-1,x:ts(y-h.s),s:y,w:2,l:4.2,spd:o,hit:!1,solid:!1,free:!0,color:wt(["#d9423f","#f2f2ee","#eeb43a","#16181d"])})}if(h.folk&&!h.announced&&h.s-l.pos<80&&(h.announced=!0,Qe("folk."+h.folk,"folk"),fe("folk",h.folk)),h.cp&&!h.done&&h.s<=c&&(h.done=!0,Zx(h)),h.kind==="tunnel"&&(c>h.s-6&&c<h.s+h.len&&(l.tunnel=1),h.leg&&!h.done&&c>h.s+45&&(h.done=!0,Ix(),fe("leg",l.legN)),!h.warned&&h.s-c<90&&(h.warned=!0,Qe("tunnel","info"))),h.kind==="toll"&&!h.done&&(!h.hint&&h.s-c<170&&(h.hint=!0,Qe("toll.hint","good")),h.s<=c+1.5))if(h.done=!0,e.lane===h.open)l.score+=500,Di("+500","good"),Qe("toll.ok","good"),Ze("good"),fe("vib",30);else{let x=Math.min(3,i.n);i.n-=x,Mo(150),l.shake=.45,l.drag=.5,Qe("toll.no","bad"),x&&Di("\u2212"+x,"bad"),Ze("crash",.6),fe("burst",e.x,1,10+3.4,"spark",16),fe("vib",[160,60,160])}}l.newsT>0&&(l.newsT-=n,l.newsT<=0&&fe("radio","news",l.level)),l.radioNext-=n,!i&&!a&&!l.tut&&l.radioNext<=0&&(fe("radio","traffic",t.id),l.radioNext=le(24,36)),!i&&!l.endless&&!l.sprint&&r>.86&&!a&&(l.sprint=!0,Qe(t.country?"sprint.border":"sprint.city","gold",{city:"to"}),Ze("sprint"),fe("sprint"));let f=!i&&To("fog")&&(t.id==="ard"||l.tour>0&&bs[l.sky].lights>.5);if(l.fogNext-=n,l.fogT-=n,f&&l.fogNext<=0&&(l.fogT=le(6,10),l.fogNext=le(18,32),Qe("fog","info")),l.fog+=((l.fogT>0?1:0)-l.fog)*Math.min(1,n*1.1),Ox(n,o),l.mode!=="play")return;let p=l.ravito?14:l.mayo>0?9:l.perk==="magnet"?5.2:0;for(let h of l.objs){if(h.ko)continue;h.drop&&(h.s+=h.spd*n);let x=h.s-l.pos;switch(h.type){case"speeder":if(h.skid){Qm(h,n,o);break}if(h.warn>0){if(h.warn-=n,h.s=c-Ar.back,h.warn<=0)if(a0(h.lane,30,h))h.hit=!0,h.right=h.lane>e.lane,Ze("whoosh");else if((h.wait-=.3)>0)h.warn=.3;else{h.dead=!0;break}}else{if(h.spd=o+13,h.s+=h.spd*n,!h.cut&&h.s>c+4.5){h.cut=!0;let y=e.lane;y!==h.lane&&y<3&&!l.objs.some(g=>g!==h&&g.solid&&g.lane===y&&g.s>c&&g.s<c+32)&&(h.lane=y,h.cutT=.9),Qe(h.right?"speeder.right":"speeder.left","warn"),fe("word",2)}h.cutT=Math.max(0,(h.cutT||0)-n),h.x+=(at[h.lane]-h.x)*Math.min(1,n*(h.cut?5:3))}h.s<c&&l.objs.some(y=>y.type==="grease"&&y.lane===h.lane&&h.s+h.l>y.s&&h.s<y.s+y.l)&&Bx(h);break;case"insere":h.skid?Qm(h,n,o):Dx(h,n,o);break;case"caravan":h.s+=h.spd*n,h.x=at[h.lane]+Math.sin(l.t*1.4+h.ph)*1.9;break;case"convoi":h.s+=h.spd*n;break;case"ghost":h.s=h.parent.s;break;case"velo":h.s+=h.spd*n,h.x+=Math.sin(l.t*3+h.seed)*.25*n;break;case"boar":x<95&&(h.moving||(h.moving=!0,Qe("boar","warn"),Ze("boar")),h.x+=h.dir*7*n);break;case"truck":if(h.choux>0&&x>16&&x<150&&(h.drop2=(h.drop2||0)-n,h.drop2<=0)){h.drop2=.55,h.choux--;let y=sa();Ei([-1,0,1]).map(m=>kt(h.lane+m,0,3)).find(m=>(l.objs.push({type:"chou",lane:m,x:at[m]+le(-.8,.8),s:h.s-1.5,w:1.1,l:1,spd:0,hit:!0,seed:Math.random()*6}),sa()<=y||!l.objs.pop()))!==void 0&&!h.announced&&(h.announced=!0,Qe("choux","warn"))}break;case"police":!h.checked&&h.s<=c+2&&(h.checked=!0,e.lane===3&&!l.fly&&(l.flash=.3,Mo(300),l.st.flash++,Di("\u2212300","bad"),Qe("flash.bau","warn"),Ze("shutter"),fe("vib",120)));break;case"cam":if(!h.checked){let y=h.s-c;y<230&&(l.camBeep-=n,h.warned||(h.warned=!0,l.camBeep=0),l.camBeep<=0&&(l.camBeep=Math.max(.18,y/110),Ze("radar"))),y<=2&&(h.checked=!0,l.gear===2&&!l.fly?(l.flash=.4,Mo(400),l.st.flash++,Di("\u2212400","bad"),Qe("flash.cam","warn",{n:_c()}),Ze("shutter"),fe("vib",150)):(Zn(50,"good"),Qe("flash.ok","good")))}break}if(l.st.flash>=2&&Ms("flash2","warn"),p&&h.bonus&&!h.taken&&x>0&&x<45&&(l.ravito||l.mayo>0||h.type==="cub"||h.type==="item")&&Math.abs(h.x-e.x)<p&&(h.x+=(e.x-h.x)*Math.min(1,n*(l.ravito?5.5:3.5))),h.pousse>0){h.pousse-=n;let y=1+h.w/2-.35;h.x=h.cote>0?Math.max(h.x,e.x+y):Math.min(h.x,e.x-y),e.lane===h.lane&&Jm(h,h.cote);continue}if(h.choc&&(h.choc=Math.max(0,h.choc-n*1.2)),h.hit&&o0[h.type]&&l.fly<=0&&l.star<=0&&e.inv<=0&&mc(h)&&Math.abs(u-h.x)>=(2+h.w)/2-.4){Jm(h,Math.sign(h.x-u));continue}if(h.hit&&mc(h)){if(l.fly>0)continue;if(h.type==="ice"){h.hit=!1,l.star<=0&&(e.lane=kt(e.lane+(e.lane===0?1:e.lane===3?-1:wt([-1,1])),0,3),l.lock=.7,Qe("ice","ice"),Ze("skid"),fe("vib",60));continue}if(l.star>0){fe("burst",h.x,1,x,"spark",14),fe("strike",h.x,x+1),oa(h),Zn(50,"gold"),Ze("smash");continue}if(h.type==="hole"&&l.perk==="holes"){h.hit=!1,e.hop=1,Ze("thump",.5),Zn(20,"good");continue}if(e.inv>0){h.type!=="works"&&h.type!=="convoi"&&(h.hit=h.type==="hole"?!1:h.hit);continue}if(h.hit=!1,h.type==="hole"&&(e.hop=1,l.st.holes++,fe("hen",h.x,x+1),l.st.holes===3&&Ms("holes3","warn")),Of(h.type,h),l.mode!=="play")return}h.solid&&h.spd>0&&!h.passed&&h.s+h.l<c&&h.type!=="ghost"&&h.type!=="speeder"&&(h.passed=!0,h.hit&&(l.st.passed++,Rr(1))),h.bonus&&!h.taken&&mc(h)&&(h.taken=!0,Jx(h))}l.objs=l.objs.filter(h=>h.s+h.l>l.pos-16&&!h.taken&&!h.dead&&h.s<l.pos+330+260);let d=l.amb;if(d)if(d.warn>0)d.warn-=n,l.sirenT-=n,d.s=l.pos-14,l.sirenT<=0&&(l.sirenT=.9,Ze("siren"));else{if(d.s+=(o+Math.max(9,.32*o))*n,mc(d)&&!d.blocked&&!l.fly&&l.star<=0&&e.inv<=0&&(d.blocked=!0,Of("amb"),l.mode!=="play"))return;!d.passed&&!d.blocked&&d.s>c+3.2&&(d.passed=!0,l.st.amb++,Zn(150,"good"),Rr(2),Qe("amb.ok","good"),Ze("good"),l.st.amb===3&&Ms("amb3","good"),l.st.amb===5&&Ms("amb5","good")),d.s-l.pos>220&&(l.amb=null)}e.lane===3&&!l.fly&&!l.tut&&!i&&!l.ravito?(l.bau+=n,l.bau>3.4&&(l.bau=0,Mo(150),Di("\u2212150","bad"),Qe("bau","warn"),Ze("bad"),fe("vib",100))):l.bau=0,!i&&t.country&&!l.endless&&l.dist>t.len*.72&&(l.vibT-=n,l.vibT<=0&&(l.vibT=le(1.2,2.8),fe("vib",35))),l.dist>=s&&Ti(i?"bonusdone":"leveldone")}function Jx(n){let e=[n.x,1.4,n.s-l.pos];switch(n.type){case"cub":l.st.cub++,l.score+=10*l.mult,Ze("coin"),fe("cub"),l.tut&&ia[l.tut.step]==="cub"&&l.st.cub>=l.tut.need&&Ao("cub");return;case"item":{let t=l.bonus;t.n++,l.score+=40,Ze("coin"),t.n%10===0&&Qe("bonus.count","gold",{n:t.n,item:vs[t.kind].item});return}case"frite":l.cornets++,Qe(l.cornets===3?"got.frite3":"got.frite","gold",{n:l.cornets});break;case"gaufre":Zn(300,"gold"),Qe("got.gaufre","gold");break;case"roadstar":l.roadstars++,Qe("got.roadstar","gold");break;case"praline":l.star=uc,Qe("got.praline","odin"),fe("odin"),Ze("thunder");break;case"speculoos":l.slow=hc.t,l.slowOn=!0,Qe("got.speculoos","gold");break;case"pistolet":l.lives<l.maxLives+1?(l.lives++,Qe("got.pistolet","good"),fe("lives")):Zn(400,"good");break;case"mayo":l.mayo&&Zn(300,"gold"),l.mayo=1,Qe("got.mayo","gold");break}fe("burst",...e,"gold",18),Ze("power",n.type),fe("skills"),fe("vib",25)}function Xf(n){if(l.mode==="play"){let e=l.star>0;l.star=Math.max(0,l.star-n),l.slow=Math.max(0,l.slow-n),l.grease=Math.max(0,l.grease-n),e&&l.star<=0&&(l.player.inv=Math.max(l.player.inv,.8)),l.tut&&(l.tut.t+=n,l.tut.step===4&&l.tut.t>9&&Ao("cub")),l.ts+=((l.slow>0?hc.fort:l.slowOn?hc.doux:1)-l.ts)*Math.min(1,n*7),u0(n*l.ts)}else if(l.mode==="finale")jx(n);else if(l.mode==="dying"){l.t+=n,l.shake=Math.max(0,l.shake-n),l.flash=Math.max(0,l.flash-n),l.drag=1;let e=wi()*Math.max(0,l.dieV=(l.dieV===void 0?1:l.dieV)-n*1.1);l.pos+=e*n}else if(l.mode==="title"){if(Rc(n,20),l.player.lane=2,l.player.x=at[2],l.player.vx=0,l.player.inv=0,l.pos>=l.nextSpawn){let e=Math.random()<.5?0:1,t=20*le(.45,.62);l.objs.some(i=>i.lane===e&&i.s>l.pos+150)||bc(e,l.pos+240,t),l.nextSpawn=l.pos+le(14,40)}l.pos>=l.bridgeNext&&(s0(),l.bridgeNext=l.pos+le(260,420)),l.objs=l.objs.filter(e=>e.s+e.l>l.pos-16&&!e.dead)}else l.t+=n*.3;l.mode!=="dying"&&(l.dieV=void 0)}var af={};cc(af,{burst:()=>Qt,clearSigns:()=>jp,dbg:()=>JS,draw:()=>Zp,grass:()=>Qp,guy:()=>Fp,init:()=>qp,resize:()=>io,screenPos:()=>Jp,setQuality:()=>rf,setSignText:()=>Gp,skyColors:()=>Kp,theme:()=>Yp,thumb:()=>ZS,view:()=>Ye});var X0=0,Cd=1,q0=2;var Or=1,$0=2,za=3,Qs=0,ni=1,li=2,hs=0,Ba=1,er=2,Id=3,Pd=4,Hu=5;var zr=100,Y0=101,j0=102,Z0=103,J0=104,K0=200,Vu=201,Q0=202,eg=203,Ld=204,xl=205,tg=206,ng=207,ig=208,sg=209,rg=210,ag=211,og=212,lg=213,cg=214,tu=0,nu=1,iu=2,Ea=3,su=4,ru=5,au=6,ou=7,Wu=0,ug=1,hg=2,Hi=0,Nd=1,Dd=2,Ud=3,bl=4,kd=5,Fd=6,Od=7;var zd=300,tr=301,Br=302,Xu=303,qu=304,vl=306,qs=1e3,rs=1001,lu=1002,In=1003,fg=1004;var yl=1005;var Sn=1006,$u=1007;var fs=1008;var ci=1009,Bd=1010,Gd=1011,Ga=1012,Yu=1013,Vi=1014,Ci=1015,Wi=1016,ju=1017,Zu=1018,Ha=1020,Hd=35902,Vd=35899,Wd=1021,Xd=1022,Ii=1023,os=1026,nr=1027,Ju=1028,Ku=1029,ir=1030,Qu=1031;var eh=1033,_l=33776,Ml=33777,Sl=33778,El=33779,th=35840,nh=35841,ih=35842,sh=35843,rh=36196,ah=37492,oh=37496,lh=37488,ch=37489,wl=37490,uh=37491,hh=37808,fh=37809,dh=37810,ph=37811,mh=37812,gh=37813,xh=37814,bh=37815,vh=37816,yh=37817,_h=37818,Mh=37819,Sh=37820,Eh=37821,wh=36492,Th=36494,Ah=36495,Rh=36283,Ch=36284,Tl=36285,Ih=36286;var qo=2300,cu=2301,Qc=2302,bd=2303,vd=2400,yd=2401,_d=2402;var dg=3200;var Ph=0,pg=1,Ns="",cn="srgb",$o="srgb-linear",Yo="linear",Bt="srgb";var eu=7680;var mg=519,gg=512,xg=513,bg=514,Lh=515,vg=516,yg=517,Nh=518,_g=519,Mg=35044,Dh=35048;var qd="300 es",zi=2e3,wa=2001;function Kx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function jo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sg(){let n=jo("canvas");return n.style.display="block",n}var h0={},Ta=null;function $d(...n){let e="THREE."+n.shift();Ta?Ta("log",e,...n):console.log(e,...n)}function Eg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=Eg(n);let e="THREE."+n.shift();if(Ta)Ta("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function st(...n){n=Eg(n);let e="THREE."+n.shift();if(Ta)Ta("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Dr(...n){let e=n.join(" ");e in h0||(h0[e]=!0,Je(...n))}function wg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Tg={[tu]:nu,[iu]:au,[su]:ou,[Ea]:ru,[nu]:tu,[au]:iu,[ou]:su,[ru]:Ea},ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],f0=1234567,Ho=Math.PI/180,Aa=180/Math.PI;function Gr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function Yd(n,e){return(n%e+e)%e}function eb(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function tb(n,e,t){return n!==e?(t-n)/(e-n):0}function Vo(n,e,t){return(1-t)*n+t*e}function nb(n,e,t,i){return Vo(n,e,1-Math.exp(-t*i))}function ib(n,e=1){return e-Math.abs(Yd(n,e*2)-e)}function sb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function rb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ab(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ob(n,e){return n+Math.random()*(e-n)}function lb(n){return n*(.5-Math.random())}function cb(n){n!==void 0&&(f0=n);let e=f0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ub(n){return n*Ho}function hb(n){return n*Aa}function fb(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function db(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function pb(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mb(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),u=r((e+i)/2),f=a((e+i)/2),p=r((e-i)/2),d=a((e-i)/2),h=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*f,c*p,c*d,o*u);break;case"YZY":n.set(c*d,o*f,c*p,o*u);break;case"ZXZ":n.set(c*p,c*d,o*f,o*u);break;case"XZX":n.set(o*f,c*x,c*h,o*u);break;case"YXY":n.set(c*h,o*f,c*x,o*u);break;case"ZYZ":n.set(c*x,c*h,o*f,o*u);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ma(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Jn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Uh={DEG2RAD:Ho,RAD2DEG:Aa,generateUUID:Gr,clamp:vt,euclideanModulo:Yd,mapLinear:eb,inverseLerp:tb,lerp:Vo,damp:nb,pingpong:ib,smoothstep:sb,smootherstep:rb,randInt:ab,randFloat:ob,randFloatSpread:lb,seededRandom:cb,degToRad:ub,radToDeg:hb,isPowerOfTwo:fb,ceilPowerOfTwo:db,floorPowerOfTwo:pb,setQuaternionFromProperEuler:mb,normalize:Jn,denormalize:Ma},ep=class ep{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ep.prototype.isVector2=!0;var de=ep,Vn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],u=i[s+1],f=i[s+2],p=i[s+3],d=r[a+0],h=r[a+1],x=r[a+2],y=r[a+3];if(p!==y||c!==d||u!==h||f!==x){let g=c*d+u*h+f*x+p*y;g<0&&(d=-d,h=-h,x=-x,y=-y,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,c=c*m+d*o,u=u*m+h*o,f=f*m+x*o,p=p*m+y*o}else{c=c*m+d*o,u=u*m+h*o,f=f*m+x*o,p=p*m+y*o;let v=1/Math.sqrt(c*c+u*u+f*f+p*p);c*=v,u*=v,f*=v,p*=v}}e[t]=c,e[t+1]=u,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],u=i[s+2],f=i[s+3],p=r[a],d=r[a+1],h=r[a+2],x=r[a+3];return e[t]=o*x+f*p+c*h-u*d,e[t+1]=c*x+f*d+u*p-o*h,e[t+2]=u*x+f*h+o*d-c*p,e[t+3]=f*x-o*p-c*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,u=o(i/2),f=o(s/2),p=o(r/2),d=c(i/2),h=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=d*f*p+u*h*x,this._y=u*h*p-d*f*x,this._z=u*f*x+d*h*p,this._w=u*f*p-d*h*x;break;case"YXZ":this._x=d*f*p+u*h*x,this._y=u*h*p-d*f*x,this._z=u*f*x-d*h*p,this._w=u*f*p+d*h*x;break;case"ZXY":this._x=d*f*p-u*h*x,this._y=u*h*p+d*f*x,this._z=u*f*x+d*h*p,this._w=u*f*p-d*h*x;break;case"ZYX":this._x=d*f*p-u*h*x,this._y=u*h*p+d*f*x,this._z=u*f*x-d*h*p,this._w=u*f*p+d*h*x;break;case"YZX":this._x=d*f*p+u*h*x,this._y=u*h*p+d*f*x,this._z=u*f*x-d*h*p,this._w=u*f*p-d*h*x;break;case"XZY":this._x=d*f*p-u*h*x,this._y=u*h*p-d*f*x,this._z=u*f*x+d*h*p,this._w=u*f*p+d*h*x;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],u=t[2],f=t[6],p=t[10],d=i+o+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-c)*h,this._y=(r-u)*h,this._z=(a-s)*h}else if(i>o&&i>p){let h=2*Math.sqrt(1+i-o-p);this._w=(f-c)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+u)/h}else if(o>p){let h=2*Math.sqrt(1+o-i-p);this._w=(r-u)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(c+f)/h}else{let h=2*Math.sqrt(1+p-i-o);this._w=(a-s)/h,this._x=(r+u)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,u=t._z,f=t._w;return this._x=i*f+a*o+s*u-r*c,this._y=s*f+a*c+r*o-i*u,this._z=r*f+a*u+i*c-s*o,this._w=a*f-i*o-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let u=Math.acos(o),f=Math.sin(u);c=Math.sin(c*u)/f,t=Math.sin(t*u)/f,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tp=class tp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(d0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(d0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,u=2*(a*s-o*i),f=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+c*u+a*p-o*f,this.y=i+c*f+o*u-r*p,this.z=s+c*p+r*f-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $f.copy(this).projectOnVector(e),this.sub($f)}reflect(e){return this.sub($f.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tp.prototype.isVector3=!0;var N=tp,$f=new N,d0=new Vn,np=class np{constructor(e,t,i,s,r,a,o,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,u)}set(e,t,i,s,r,a,o,c,u){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],u=i[1],f=i[4],p=i[7],d=i[2],h=i[5],x=i[8],y=s[0],g=s[3],m=s[6],v=s[1],T=s[4],b=s[7],M=s[2],E=s[5],C=s[8];return r[0]=a*y+o*v+c*M,r[3]=a*g+o*T+c*E,r[6]=a*m+o*b+c*C,r[1]=u*y+f*v+p*M,r[4]=u*g+f*T+p*E,r[7]=u*m+f*b+p*C,r[2]=d*y+h*v+x*M,r[5]=d*g+h*T+x*E,r[8]=d*m+h*b+x*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],f=e[8];return t*a*f-t*o*u-i*r*f+i*o*c+s*r*u-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],f=e[8],p=f*a-o*u,d=o*c-f*r,h=u*r-a*c,x=t*p+i*d+s*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=p*y,e[1]=(s*u-f*i)*y,e[2]=(o*i-s*a)*y,e[3]=d*y,e[4]=(f*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=h*y,e[7]=(i*c-u*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),u=Math.sin(r);return this.set(i*c,i*u,-i*(c*a+u*o)+a+e,-s*u,s*c,-s*(-u*a+c*o)+o+t,0,0,1),this}scale(e,t){return Dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yf.makeScale(e,t)),this}rotate(e){return Dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yf.makeRotation(-e)),this}translate(e,t){return Dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};np.prototype.isMatrix3=!0;var lt=np,Yf=new lt,p0=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),m0=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gb(){let n={enabled:!0,workingColorSpace:$o,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Bt&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Bt&&(s.r=Sa(s.r),s.g=Sa(s.g),s.b=Sa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ns?Yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Dr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Dr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$o]:{primaries:e,whitePoint:i,transfer:Yo,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:i,transfer:Bt,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}var Tt=gb();function Rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var la,uu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{la===void 0&&(la=jo("canvas")),la.width=e.width,la.height=e.height;let s=la.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=la}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Rs(t[i]/255)*255):t[i]=Rs(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xb=0,Ra=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xb++}),this.uuid=Gr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jf(s[a].image)):r.push(jf(s[a]))}else r=jf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function jf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var bb=0,Zf=new N,Qn=class n extends ls{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=rs,s=rs,r=Sn,a=fs,o=Ii,c=ci,u=n.DEFAULT_ANISOTROPY,f=Ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bb++}),this.uuid=Gr(),this.name="",this.source=new Ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Zf).x}get height(){return this.source.getSize(Zf).y}get depth(){return this.source.getSize(Zf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case rs:e.x=e.x<0?0:1;break;case lu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case rs:e.y=e.y<0?0:1;break;case lu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=zd;Qn.DEFAULT_ANISOTROPY=1;var ip=class ip{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,u=c[0],f=c[4],p=c[8],d=c[1],h=c[5],x=c[9],y=c[2],g=c[6],m=c[10];if(Math.abs(f-d)<.01&&Math.abs(p-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+y)<.1&&Math.abs(x+g)<.1&&Math.abs(u+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(u+1)/2,b=(h+1)/2,M=(m+1)/2,E=(f+d)/4,C=(p+y)/4,_=(x+g)/4;return T>b&&T>M?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=C/i):b>M?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=E/s,r=_/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=C/r,s=_/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-x)*(g-x)+(p-y)*(p-y)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(p-y)/v,this.z=(d-f)/v,this.w=Math.acos((u+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ip.prototype.isVector4=!0;var nn=ip,hu=class extends ls{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nn(0,0,e,t),this.scissorTest=!1,this.viewport=new nn(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new Qn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ra(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends hu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zo=class extends Qn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fu=class extends Qn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Gu=class Gu{constructor(e,t,i,s,r,a,o,c,u,f,p,d,h,x,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,u,f,p,d,h,x,y,g)}set(e,t,i,s,r,a,o,c,u,f,p,d,h,x,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=u,m[6]=f,m[10]=p,m[14]=d,m[3]=h,m[7]=x,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ca.setFromMatrixColumn(e,0).length(),r=1/ca.setFromMatrixColumn(e,1).length(),a=1/ca.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),u=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*f,h=a*p,x=o*f,y=o*p;t[0]=c*f,t[4]=-c*p,t[8]=u,t[1]=h+x*u,t[5]=d-y*u,t[9]=-o*c,t[2]=y-d*u,t[6]=x+h*u,t[10]=a*c}else if(e.order==="YXZ"){let d=c*f,h=c*p,x=u*f,y=u*p;t[0]=d+y*o,t[4]=x*o-h,t[8]=a*u,t[1]=a*p,t[5]=a*f,t[9]=-o,t[2]=h*o-x,t[6]=y+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*f,h=c*p,x=u*f,y=u*p;t[0]=d-y*o,t[4]=-a*p,t[8]=x+h*o,t[1]=h+x*o,t[5]=a*f,t[9]=y-d*o,t[2]=-a*u,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*f,h=a*p,x=o*f,y=o*p;t[0]=c*f,t[4]=x*u-h,t[8]=d*u+y,t[1]=c*p,t[5]=y*u+d,t[9]=h*u-x,t[2]=-u,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,h=a*u,x=o*c,y=o*u;t[0]=c*f,t[4]=y-d*p,t[8]=x*p+h,t[1]=p,t[5]=a*f,t[9]=-o*f,t[2]=-u*f,t[6]=h*p+x,t[10]=d-y*p}else if(e.order==="XZY"){let d=a*c,h=a*u,x=o*c,y=o*u;t[0]=c*f,t[4]=-p,t[8]=u*f,t[1]=d*p+y,t[5]=a*f,t[9]=h*p-x,t[2]=x*p-h,t[6]=o*f,t[10]=y*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vb,e,yb)}lookAt(e,t,i){let s=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Bs.crossVectors(i,pi),Bs.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Bs.crossVectors(i,pi)),Bs.normalize(),Cc.crossVectors(pi,Bs),s[0]=Bs.x,s[4]=Cc.x,s[8]=pi.x,s[1]=Bs.y,s[5]=Cc.y,s[9]=pi.y,s[2]=Bs.z,s[6]=Cc.z,s[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],u=i[12],f=i[1],p=i[5],d=i[9],h=i[13],x=i[2],y=i[6],g=i[10],m=i[14],v=i[3],T=i[7],b=i[11],M=i[15],E=s[0],C=s[4],_=s[8],R=s[12],P=s[1],L=s[5],O=s[9],G=s[13],D=s[2],U=s[6],q=s[10],V=s[14],Q=s[3],Y=s[7],ee=s[11],te=s[15];return r[0]=a*E+o*P+c*D+u*Q,r[4]=a*C+o*L+c*U+u*Y,r[8]=a*_+o*O+c*q+u*ee,r[12]=a*R+o*G+c*V+u*te,r[1]=f*E+p*P+d*D+h*Q,r[5]=f*C+p*L+d*U+h*Y,r[9]=f*_+p*O+d*q+h*ee,r[13]=f*R+p*G+d*V+h*te,r[2]=x*E+y*P+g*D+m*Q,r[6]=x*C+y*L+g*U+m*Y,r[10]=x*_+y*O+g*q+m*ee,r[14]=x*R+y*G+g*V+m*te,r[3]=v*E+T*P+b*D+M*Q,r[7]=v*C+T*L+b*U+M*Y,r[11]=v*_+T*O+b*q+M*ee,r[15]=v*R+T*G+b*V+M*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],u=e[13],f=e[2],p=e[6],d=e[10],h=e[14],x=e[3],y=e[7],g=e[11],m=e[15],v=c*h-u*d,T=o*h-u*p,b=o*d-c*p,M=a*h-u*f,E=a*d-c*f,C=a*p-o*f;return t*(y*v-g*T+m*b)-i*(x*v-g*M+m*E)+s*(x*T-y*M+m*C)-r*(x*b-y*E+g*C)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],u=e[6],f=e[10];return t*(a*f-o*u)-i*(r*f-o*c)+s*(r*u-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],f=e[8],p=e[9],d=e[10],h=e[11],x=e[12],y=e[13],g=e[14],m=e[15],v=t*o-i*a,T=t*c-s*a,b=t*u-r*a,M=i*c-s*o,E=i*u-r*o,C=s*u-r*c,_=f*y-p*x,R=f*g-d*x,P=f*m-h*x,L=p*g-d*y,O=p*m-h*y,G=d*m-h*g,D=v*G-T*O+b*L+M*P-E*R+C*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return e[0]=(o*G-c*O+u*L)*U,e[1]=(s*O-i*G-r*L)*U,e[2]=(y*C-g*E+m*M)*U,e[3]=(d*E-p*C-h*M)*U,e[4]=(c*P-a*G-u*R)*U,e[5]=(t*G-s*P+r*R)*U,e[6]=(g*b-x*C-m*T)*U,e[7]=(f*C-d*b+h*T)*U,e[8]=(a*O-o*P+u*_)*U,e[9]=(i*P-t*O-r*_)*U,e[10]=(x*E-y*b+m*v)*U,e[11]=(p*b-f*E-h*v)*U,e[12]=(o*R-a*L-c*_)*U,e[13]=(t*L-i*R+s*_)*U,e[14]=(y*T-x*M-g*v)*U,e[15]=(f*M-p*T+d*v)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,u=r*a,f=r*o;return this.set(u*a+i,u*o-s*c,u*c+s*o,0,u*o+s*c,f*o+i,f*c-s*a,0,u*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,u=r+r,f=a+a,p=o+o,d=r*u,h=r*f,x=r*p,y=a*f,g=a*p,m=o*p,v=c*u,T=c*f,b=c*p,M=i.x,E=i.y,C=i.z;return s[0]=(1-(y+m))*M,s[1]=(h+b)*M,s[2]=(x-T)*M,s[3]=0,s[4]=(h-b)*E,s[5]=(1-(d+m))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(x+T)*C,s[9]=(g-v)*C,s[10]=(1-(d+y))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ca.set(s[0],s[1],s[2]).length(),o=ca.set(s[4],s[5],s[6]).length(),c=ca.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ui.copy(this);let u=1/a,f=1/o,p=1/c;return Ui.elements[0]*=u,Ui.elements[1]*=u,Ui.elements[2]*=u,Ui.elements[4]*=f,Ui.elements[5]*=f,Ui.elements[6]*=f,Ui.elements[8]*=p,Ui.elements[9]*=p,Ui.elements[10]*=p,t.setFromRotationMatrix(Ui),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=zi,c=!1){let u=this.elements,f=2*r/(t-e),p=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s),x,y;if(c)x=r/(a-r),y=a*r/(a-r);else if(o===zi)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===wa)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=p,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=zi,c=!1){let u=this.elements,f=2/(t-e),p=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s),x,y;if(c)x=1/(a-r),y=a/(a-r);else if(o===zi)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===wa)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=p,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=x,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Gu.prototype.isMatrix4=!0;var Ct=Gu,ca=new N,Ui=new Ct,vb=new N(0,0,0),yb=new N(1,1,1),Bs=new N,Cc=new N,pi=new N,g0=new Ct,x0=new Vn,gi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],u=s[5],f=s[9],p=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-vt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return g0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(g0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return x0.setFromEuler(this),this.setFromQuaternion(x0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_b=0,b0=new N,ua=new Vn,Ss=new Ct,Ic=new N,Do=new N,Mb=new N,Sb=new Vn,v0=new N(1,0,0),y0=new N(0,1,0),_0=new N(0,0,1),M0={type:"added"},Eb={type:"removed"},ha={type:"childadded",child:null},Jf={type:"childremoved",child:null},Un=class n extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_b++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new gi,i=new Vn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new lt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis(v0,e)}rotateY(e){return this.rotateOnAxis(y0,e)}rotateZ(e){return this.rotateOnAxis(_0,e)}translateOnAxis(e,t){return b0.copy(e).applyQuaternion(this.quaternion),this.position.add(b0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(v0,e)}translateY(e){return this.translateOnAxis(y0,e)}translateZ(e){return this.translateOnAxis(_0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ic.copy(e):Ic.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(Do,Ic,this.up):Ss.lookAt(Ic,Do,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),ua.setFromRotationMatrix(Ss),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(M0),ha.child=e,this.dispatchEvent(ha),ha.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Eb),Jf.child=e,this.dispatchEvent(Jf),Jf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(M0),ha.child=e,this.dispatchEvent(ha),ha.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,e,Mb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,Sb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){let p=c[u];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),u=a(e.textures),f=a(e.images),p=a(e.shapes),d=a(e.skeletons),h=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let c=[];for(let u in o){let f=o[u];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Un.DEFAULT_UP=new N(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nr=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},wb={type:"move"},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),m=this._getHandJoint(u,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],d=f.position.distanceTo(p.position),h=.02,x=.005;u.inputState.pinching&&d>h+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Nr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ag={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gs={h:0,s:0,l:0},Pc={h:0,s:0,l:0};function Kf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Tt.workingColorSpace){if(e=Yd(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Kf(a,r,e+1/3),this.g=Kf(a,r,e),this.b=Kf(a,r,e-1/3)}return Tt.colorSpaceToWorking(this,s),this}setStyle(e,t=cn){function i(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let i=Ag[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}copyLinearToSRGB(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return Tt.workingToColorSpace(Hn.copy(this),e),Math.round(vt(Hn.r*255,0,255))*65536+Math.round(vt(Hn.g*255,0,255))*256+Math.round(vt(Hn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Hn.copy(this),t);let i=Hn.r,s=Hn.g,r=Hn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,u,f=(o+a)/2;if(o===a)c=0,u=0;else{let p=a-o;switch(u=f<=.5?p/(a+o):p/(2-a-o),a){case i:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-i)/p+2;break;case r:c=(i-s)/p+4;break}c/=6}return e.h=c,e.s=u,e.l=f,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=cn){Tt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,i=Hn.g,s=Hn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Gs),this.setHSL(Gs.h+e,Gs.s+t,Gs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gs),e.getHSL(Pc);let i=Vo(Gs.h,Pc.h,t),s=Vo(Gs.s,Pc.s,t),r=Vo(Gs.l,Pc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new et;et.NAMES=Ag;var Ko=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new et(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ia=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ki=new N,Es=new N,Qf=new N,ws=new N,fa=new N,da=new N,S0=new N,ed=new N,td=new N,nd=new N,id=new nn,sd=new nn,rd=new nn,Xs=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ki.subVectors(e,t),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ki.subVectors(s,t),Es.subVectors(i,t),Qf.subVectors(e,t);let a=ki.dot(ki),o=ki.dot(Es),c=ki.dot(Qf),u=Es.dot(Es),f=Es.dot(Qf),p=a*u-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,h=(u*c-o*f)*d,x=(a*f-o*c)*d;return r.set(1-h-x,x,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,ws)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ws.x),c.addScaledVector(a,ws.y),c.addScaledVector(o,ws.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return id.setScalar(0),sd.setScalar(0),rd.setScalar(0),id.fromBufferAttribute(e,t),sd.fromBufferAttribute(e,i),rd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(id,r.x),a.addScaledVector(sd,r.y),a.addScaledVector(rd,r.z),a}static isFrontFacing(e,t,i,s){return ki.subVectors(i,t),Es.subVectors(e,t),ki.cross(Es).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),ki.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;fa.subVectors(s,i),da.subVectors(r,i),ed.subVectors(e,i);let c=fa.dot(ed),u=da.dot(ed);if(c<=0&&u<=0)return t.copy(i);td.subVectors(e,s);let f=fa.dot(td),p=da.dot(td);if(f>=0&&p<=f)return t.copy(s);let d=c*p-f*u;if(d<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(fa,a);nd.subVectors(e,r);let h=fa.dot(nd),x=da.dot(nd);if(x>=0&&h<=x)return t.copy(r);let y=h*u-c*x;if(y<=0&&u>=0&&x<=0)return o=u/(u-x),t.copy(i).addScaledVector(da,o);let g=f*x-h*p;if(g<=0&&p-f>=0&&h-x>=0)return S0.subVectors(r,s),o=(p-f)/(p-f+(h-x)),t.copy(s).addScaledVector(S0,o);let m=1/(g+y+d);return a=y*m,o=d*m,t.copy(i).addScaledVector(fa,a).addScaledVector(da,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cs=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lc.copy(i.boundingBox)),Lc.applyMatrix4(e.matrixWorld),this.union(Lc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Uo),Nc.subVectors(this.max,Uo),pa.subVectors(e.a,Uo),ma.subVectors(e.b,Uo),ga.subVectors(e.c,Uo),Hs.subVectors(ma,pa),Vs.subVectors(ga,ma),Cr.subVectors(pa,ga);let t=[0,-Hs.z,Hs.y,0,-Vs.z,Vs.y,0,-Cr.z,Cr.y,Hs.z,0,-Hs.x,Vs.z,0,-Vs.x,Cr.z,0,-Cr.x,-Hs.y,Hs.x,0,-Vs.y,Vs.x,0,-Cr.y,Cr.x,0];return!ad(t,pa,ma,ga,Nc)||(t=[1,0,0,0,1,0,0,0,1],!ad(t,pa,ma,ga,Nc))?!1:(Dc.crossVectors(Hs,Vs),t=[Dc.x,Dc.y,Dc.z],ad(t,pa,ma,ga,Nc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ts=[new N,new N,new N,new N,new N,new N,new N,new N],Fi=new N,Lc=new cs,pa=new N,ma=new N,ga=new N,Hs=new N,Vs=new N,Cr=new N,Uo=new N,Nc=new N,Dc=new N,Ir=new N;function ad(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ir.fromArray(n,r);let o=s.x*Math.abs(Ir.x)+s.y*Math.abs(Ir.y)+s.z*Math.abs(Ir.z),c=e.dot(Ir),u=t.dot(Ir),f=i.dot(Ir);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>o)return!1}return!0}var gn=new N,Uc=new de,Tb=0,Kn=class extends ls{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Mg,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Uc.fromBufferAttribute(this,t),Uc.applyMatrix3(e),this.setXY(t,Uc.x,Uc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ma(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ma(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ma(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ma(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ma(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Jn(t,this.array),i=Jn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Jn(t,this.array),i=Jn(i,this.array),s=Jn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Jn(t,this.array),i=Jn(i,this.array),s=Jn(s,this.array),r=Jn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Qo=class extends Kn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var el=class extends Kn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var it=class extends Kn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ab=new cs,ko=new N,od=new N,Cs=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ab.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ko.subVectors(e,this.center);let t=ko.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ko,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(od.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ko.copy(e.center).add(od)),this.expandByPoint(ko.copy(e.center).sub(od))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rb=0,Ri=new Ct,ld=new Un,xa=new N,mi=new cs,Fo=new cs,Cn=new N,qt=class n extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rb++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kx(e)?el:Qo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new lt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,i){return Ri.makeTranslation(e,t,i),this.applyMatrix4(Ri),this}scale(e,t,i){return Ri.makeScale(e,t,i),this.applyMatrix4(Ri),this}lookAt(e){return ld.lookAt(e),ld.updateMatrix(),this.applyMatrix4(ld.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fo.setFromBufferAttribute(o),this.morphTargetsRelative?(Cn.addVectors(mi.min,Fo.min),mi.expandByPoint(Cn),Cn.addVectors(mi.max,Fo.max),mi.expandByPoint(Cn)):(mi.expandByPoint(Fo.min),mi.expandByPoint(Fo.max))}mi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Cn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Cn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)Cn.fromBufferAttribute(o,u),c&&(xa.fromBufferAttribute(e,u),Cn.add(xa)),s=Math.max(s,i.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Kn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let _=0;_<i.count;_++)o[_]=new N,c[_]=new N;let u=new N,f=new N,p=new N,d=new de,h=new de,x=new de,y=new N,g=new N;function m(_,R,P){u.fromBufferAttribute(i,_),f.fromBufferAttribute(i,R),p.fromBufferAttribute(i,P),d.fromBufferAttribute(r,_),h.fromBufferAttribute(r,R),x.fromBufferAttribute(r,P),f.sub(u),p.sub(u),h.sub(d),x.sub(d);let L=1/(h.x*x.y-x.x*h.y);isFinite(L)&&(y.copy(f).multiplyScalar(x.y).addScaledVector(p,-h.y).multiplyScalar(L),g.copy(p).multiplyScalar(h.x).addScaledVector(f,-x.x).multiplyScalar(L),o[_].add(y),o[R].add(y),o[P].add(y),c[_].add(g),c[R].add(g),c[P].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let _=0,R=v.length;_<R;++_){let P=v[_],L=P.start,O=P.count;for(let G=L,D=L+O;G<D;G+=3)m(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let T=new N,b=new N,M=new N,E=new N;function C(_){M.fromBufferAttribute(s,_),E.copy(M);let R=o[_];T.copy(R),T.sub(M.multiplyScalar(M.dot(R))).normalize(),b.crossVectors(E,R);let L=b.dot(c[_])<0?-1:1;a.setXYZW(_,T.x,T.y,T.z,L)}for(let _=0,R=v.length;_<R;++_){let P=v[_],L=P.start,O=P.count;for(let G=L,D=L+O;G<D;G+=3)C(e.getX(G+0)),C(e.getX(G+1)),C(e.getX(G+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Kn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,u=new N,f=new N,p=new N;if(e)for(let d=0,h=e.count;d<h;d+=3){let x=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,y),u.fromBufferAttribute(i,g),o.add(f),c.add(f),u.add(f),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(o,c){let u=o.array,f=o.itemSize,p=o.normalized,d=new u.constructor(c.length*f),h=0,x=0;for(let y=0,g=c.length;y<g;y++){o.isInterleavedBufferAttribute?h=c[y]*o.data.stride+o.offset:h=c[y]*f;for(let m=0;m<f;m++)d[x++]=u[h++]}return new Kn(d,f,p)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],u=e(c,i);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let c=[],u=r[o];for(let f=0,p=u.length;f<p;f++){let d=u[f],h=e(d,i);c.push(h)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let u=i[c];e.data.attributes[c]=u.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],f=[];for(let p=0,d=u.length;p<d;p++){let h=u[p];f.push(h.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(t))}let r=e.morphAttributes;for(let u in r){let f=[],p=r[u];for(let d=0,h=p.length;d<h;d++)f.push(p[d].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,f=a.length;u<f;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cd=new N,Cb=new N,Ib=new lt,Oi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=cd.subVectors(i,t).cross(Cb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(cd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ib.getNormalMatrix(e),s=this.coplanarPoint(cd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pb=0,Is=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=Gr(),this.name="",this.type="Material",this.blending=Ba,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ld,this.blendDst=xl,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eu,this.stencilZFail=eu,this.stencilZPass=eu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var As=new N,ud=new N,kc=new N,Fc=new N,tl=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,As)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=As.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(As.copy(this.origin).addScaledVector(this.direction,t),As.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ud.copy(e).add(t).multiplyScalar(.5),kc.copy(t).sub(e).normalize(),Fc.copy(this.origin).sub(ud);let r=e.distanceTo(t)*.5,a=-this.direction.dot(kc),o=Fc.dot(this.direction),c=-Fc.dot(kc),u=Fc.lengthSq(),f=Math.abs(1-a*a),p,d,h,x;if(f>0)if(p=a*c-o,d=a*o-c,x=r*f,p>=0)if(d>=-x)if(d<=x){let y=1/f;p*=y,d*=y,h=p*(p+a*d+2*o)+d*(a*p+d+2*c)+u}else d=r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*c)+u;else d=-r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*c)+u;else d<=-x?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-c),r),h=-p*p+d*(d+2*c)+u):d<=x?(p=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+u):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-c),r),h=-p*p+d*(d+2*c)+u);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ud).addScaledVector(kc,d),h}intersectSphere(e,t){if(e.radius<0)return null;As.subVectors(e.center,this.origin);let i=As.dot(this.direction),s=As.dot(As)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),f>=0?(r=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,c=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,c=(e.min.z-d.z)*p),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,As)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,u=o.y,f=o.z,p=e.x-a.x,d=e.y-a.y,h=e.z-a.z,x=t.x-a.x,y=t.y-a.y,g=t.z-a.z,m=i.x-a.x,v=i.y-a.y,T=i.z-a.z,b=Math.abs(c),M=Math.abs(u),E=Math.abs(f),C,_,R,P,L,O,G,D,U,q,V,Q;if(b>=M&&b>=E?(R=c,O=p,U=x,Q=m,c>=0?(C=u,_=f,P=d,L=h,G=y,D=g,q=v,V=T):(C=f,_=u,P=h,L=d,G=g,D=y,q=T,V=v)):M>=E?(R=u,O=d,U=y,Q=v,u>=0?(C=f,_=c,P=h,L=p,G=g,D=x,q=T,V=m):(C=c,_=f,P=p,L=h,G=x,D=g,q=m,V=T)):(R=f,O=h,U=g,Q=T,f>=0?(C=c,_=u,P=p,L=d,G=x,D=y,q=m,V=v):(C=u,_=c,P=d,L=p,G=y,D=x,q=v,V=m)),R===0)return null;let Y=C/R,ee=_/R,te=1/R,Oe=P-Y*O,Ne=L-ee*O,yt=G-Y*U,bt=D-ee*U,dt=q-Y*Q,Z=V-ee*Q,se=dt*bt-Z*yt,ye=Oe*Z-Ne*dt,Ie=yt*Ne-bt*Oe;if(s){if(se<0||ye<0||Ie<0)return null}else if((se<0||ye<0||Ie<0)&&(se>0||ye>0||Ie>0))return null;let ge=se+ye+Ie;if(ge===0)return null;let We=te*(se*O+ye*U+Ie*Q);return(ge>0?We<0:We>0)?null:this.at(We/ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends Is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},E0=new Ct,Pr=new tl,Oc=new Cs,w0=new N,zc=new N,Bc=new N,Gc=new N,hd=new N,Hc=new N,T0=new N,Vc=new N,pn=class extends Un{constructor(e=new qt,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Hc.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let f=o[c],p=r[c];f!==0&&(hd.fromBufferAttribute(p,e),a?Hc.addScaledVector(hd,f):Hc.addScaledVector(hd.sub(t),f))}t.add(Hc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oc.copy(i.boundingSphere),Oc.applyMatrix4(r),Pr.copy(e.ray).recast(e.near),!(Oc.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Oc,w0)===null||Pr.origin.distanceToSquared(w0)>(e.far-e.near)**2))&&(E0.copy(r).invert(),Pr.copy(e.ray).applyMatrix4(E0),!(i.boundingBox!==null&&Pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let g=d[x],m=a[g.materialIndex],v=Math.max(g.start,h.start),T=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let b=v,M=T;b<M;b+=3){let E=o.getX(b),C=o.getX(b+1),_=o.getX(b+2);s=Wc(this,m,e,i,u,f,p,E,C,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,h.start),y=Math.min(o.count,h.start+h.count);for(let g=x,m=y;g<m;g+=3){let v=o.getX(g),T=o.getX(g+1),b=o.getX(g+2);s=Wc(this,a,e,i,u,f,p,v,T,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let g=d[x],m=a[g.materialIndex],v=Math.max(g.start,h.start),T=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let b=v,M=T;b<M;b+=3){let E=b,C=b+1,_=b+2;s=Wc(this,m,e,i,u,f,p,E,C,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,h.start),y=Math.min(c.count,h.start+h.count);for(let g=x,m=y;g<m;g+=3){let v=g,T=g+1,b=g+2;s=Wc(this,a,e,i,u,f,p,v,T,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Lb(n,e,t,i,s,r,a,o){let c;if(e.side===ni?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Qs,o),c===null)return null;Vc.copy(o),Vc.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(Vc);return u<t.near||u>t.far?null:{distance:u,point:Vc.clone(),object:n}}function Wc(n,e,t,i,s,r,a,o,c,u){n.getVertexPosition(o,zc),n.getVertexPosition(c,Bc),n.getVertexPosition(u,Gc);let f=Lb(n,e,t,i,zc,Bc,Gc,T0);if(f){let p=new N;Xs.getBarycoord(T0,zc,Bc,Gc,p),s&&(f.uv=Xs.getInterpolatedAttribute(s,o,c,u,p,new de)),r&&(f.uv1=Xs.getInterpolatedAttribute(r,o,c,u,p,new de)),a&&(f.normal=Xs.getInterpolatedAttribute(a,o,c,u,p,new N),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:c,c:u,normal:new N,materialIndex:0};Xs.getNormal(zc,Bc,Gc,d.normal),f.face=d,f.barycoord=p}return f}var Ur=class extends Qn{constructor(e=null,t=1,i=1,s,r,a,o,c,u=In,f=In,p,d){super(null,a,o,c,u,f,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $s=class extends Kn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ba=new Ct,A0=new Ct,Xc=[],R0=new cs,Nb=new Ct,Oo=new pn,zo=new Cs,Pa=class extends pn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $s(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Nb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ba),R0.copy(e.boundingBox).applyMatrix4(ba),this.boundingBox.union(R0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ba),zo.copy(e.boundingSphere).applyMatrix4(ba),this.boundingSphere.union(zo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(i),e.ray.intersectsSphere(zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ba),A0.multiplyMatrices(i,ba),Oo.matrixWorld=A0,Oo.raycast(e,Xc);for(let a=0,o=Xc.length;a<o;a++){let c=Xc[a];c.instanceId=r,c.object=this,t.push(c)}Xc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(s*this.count),s,this.count,Ju,Ci));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Lr=new Cs,Db=new de(.5,.5),qc=new N,La=class{constructor(e=new Oi,t=new Oi,i=new Oi,s=new Oi,r=new Oi,a=new Oi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],u=r[3],f=r[4],p=r[5],d=r[6],h=r[7],x=r[8],y=r[9],g=r[10],m=r[11],v=r[12],T=r[13],b=r[14],M=r[15];if(s[0].setComponents(u-a,h-f,m-x,M-v).normalize(),s[1].setComponents(u+a,h+f,m+x,M+v).normalize(),s[2].setComponents(u+o,h+p,m+y,M+T).normalize(),s[3].setComponents(u-o,h-p,m-y,M-T).normalize(),i)s[4].setComponents(c,d,g,b).normalize(),s[5].setComponents(u-c,h-d,m-g,M-b).normalize();else if(s[4].setComponents(u-c,h-d,m-g,M-b).normalize(),t===zi)s[5].setComponents(u+c,h+d,m+g,M+b).normalize();else if(t===wa)s[5].setComponents(c,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){Lr.center.set(0,0,0);let t=Db.distanceTo(e.center);return Lr.radius=.7071067811865476+t,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(qc.x=s.normal.x>0?e.max.x:e.min.x,qc.y=s.normal.y>0?e.max.y:e.min.y,qc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var du=class extends Is{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pu=new N,mu=new N,C0=new Ct,Bo=new tl,$c=new Cs,fd=new N,I0=new N,gu=class extends Un{constructor(e=new qt,t=new du){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)pu.fromBufferAttribute(t,s-1),mu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=pu.distanceTo(mu);e.setAttribute("lineDistance",new it(i,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(s),$c.radius+=r,e.ray.intersectsSphere($c)===!1)return;C0.copy(s).invert(),Bo.copy(e.ray).applyMatrix4(C0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,u=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){let h=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let y=h,g=x-1;y<g;y+=u){let m=f.getX(y),v=f.getX(y+1),T=Yc(this,e,Bo,c,m,v,y);T&&t.push(T)}if(this.isLineLoop){let y=f.getX(x-1),g=f.getX(h),m=Yc(this,e,Bo,c,y,g,x-1);m&&t.push(m)}}else{let h=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let y=h,g=x-1;y<g;y+=u){let m=Yc(this,e,Bo,c,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=Yc(this,e,Bo,c,x-1,h,x-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(pu.fromBufferAttribute(o,s),mu.fromBufferAttribute(o,r),t.distanceSqToSegment(pu,mu,fd,I0)>i)return;fd.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(fd);if(!(u<e.near||u>e.far))return{distance:u,point:I0.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var P0=new N,L0=new N,nl=class extends gu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)P0.fromBufferAttribute(t,s),L0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+P0.distanceTo(L0);e.setAttribute("lineDistance",new it(i,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var il=class extends Qn{constructor(e=[],t=tr,i,s,r,a,o,c,u,f){super(e,t,i,s,r,a,o,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bi=class extends Qn{constructor(e,t,i,s,r,a,o,c,u){super(e,t,i,s,r,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ys=class extends Qn{constructor(e,t,i=Vi,s,r,a,o=In,c=In,u,f=os,p=1){if(f!==os&&f!==nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,c,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ra(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xu=class extends Ys{constructor(e,t=Vi,i=tr,s,r,a=In,o=In,c,u=os){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,c,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sl=class extends Qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ti=class n extends qt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],u=[],f=[],p=[],d=0,h=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(p,2));function x(y,g,m,v,T,b,M,E,C,_,R){let P=b/C,L=M/_,O=b/2,G=M/2,D=E/2,U=C+1,q=_+1,V=0,Q=0,Y=new N;for(let ee=0;ee<q;ee++){let te=ee*L-G;for(let Oe=0;Oe<U;Oe++){let Ne=Oe*P-O;Y[y]=Ne*v,Y[g]=te*T,Y[m]=D,u.push(Y.x,Y.y,Y.z),Y[y]=0,Y[g]=0,Y[m]=E>0?1:-1,f.push(Y.x,Y.y,Y.z),p.push(Oe/C),p.push(1-ee/_),V+=1}}for(let ee=0;ee<_;ee++)for(let te=0;te<C;te++){let Oe=d+te+U*ee,Ne=d+te+U*(ee+1),yt=d+(te+1)+U*(ee+1),bt=d+(te+1)+U*ee;c.push(Oe,Ne,bt),c.push(Ne,yt,bt),Q+=6}o.addGroup(h,Q,R),h+=Q,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Na=class n extends qt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],u=new N,f=new de;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let h=i+p/t*s;u.x=e*Math.cos(h),u.y=e*Math.sin(h),a.push(u.x,u.y,u.z),o.push(0,0,1),f.x=(a[d]/e+1)/2,f.y=(a[d+1]/e+1)/2,c.push(f.x,f.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xt=class n extends qt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],d=[],h=[],x=0,y=[],g=i/2,m=0;v(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(h,2));function v(){let b=new N,M=new N,E=0,C=(t-e)/i;for(let _=0;_<=r;_++){let R=[],P=_/r,L=P*(t-e)+e;for(let O=0;O<=s;O++){let G=O/s,D=G*c+o,U=Math.sin(D),q=Math.cos(D);M.x=L*U,M.y=-P*i+g,M.z=L*q,p.push(M.x,M.y,M.z),b.set(U,C,q).normalize(),d.push(b.x,b.y,b.z),h.push(G,1-P),R.push(x++)}y.push(R)}for(let _=0;_<s;_++)for(let R=0;R<r;R++){let P=y[R][_],L=y[R+1][_],O=y[R+1][_+1],G=y[R][_+1];(e>0||R!==0)&&(f.push(P,L,G),E+=3),(t>0||R!==r-1)&&(f.push(L,O,G),E+=3)}u.addGroup(m,E,0),m+=E}function T(b){let M=x,E=new de,C=new N,_=0,R=b===!0?e:t,P=b===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,g*P,0),d.push(0,P,0),h.push(.5,.5),x++;let L=x;for(let O=0;O<=s;O++){let D=O/s*c+o,U=Math.cos(D),q=Math.sin(D);C.x=R*q,C.y=g*P,C.z=R*U,p.push(C.x,C.y,C.z),d.push(0,P,0),E.x=U*.5+.5,E.y=q*.5*P+.5,h.push(E.x,E.y),x++}for(let O=0;O<s;O++){let G=M+O,D=L+O;b===!0?f.push(D,D+1,G):f.push(D+1,D,G),_+=3}u.addGroup(m,_,b===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},un=class n extends xt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bu=class n extends qt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),u(i),f(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new N,b=new N,M=new N;for(let E=0;E<t.length;E+=3)h(t[E+0],T),h(t[E+1],b),h(t[E+2],M),c(T,b,M,v)}function c(v,T,b,M){let E=M+1,C=[];for(let _=0;_<=E;_++){C[_]=[];let R=v.clone().lerp(b,_/E),P=T.clone().lerp(b,_/E),L=E-_;for(let O=0;O<=L;O++)O===0&&_===E?C[_][O]=R:C[_][O]=R.clone().lerp(P,O/L)}for(let _=0;_<E;_++)for(let R=0;R<2*(E-_)-1;R++){let P=Math.floor(R/2);R%2===0?(d(C[_][P+1]),d(C[_+1][P]),d(C[_][P])):(d(C[_][P+1]),d(C[_+1][P+1]),d(C[_+1][P]))}}function u(v){let T=new N;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(v),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function f(){let v=new N;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let b=g(v)/2/Math.PI+.5,M=m(v)/Math.PI+.5;a.push(b,1-M)}x(),p()}function p(){for(let v=0;v<a.length;v+=6){let T=a[v+0],b=a[v+2],M=a[v+4],E=Math.max(T,b,M),C=Math.min(T,b,M);E>.9&&C<.1&&(T<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function h(v,T){let b=v*3;T.x=e[b+0],T.y=e[b+1],T.z=e[b+2]}function x(){let v=new N,T=new N,b=new N,M=new N,E=new de,C=new de,_=new de;for(let R=0,P=0;R<r.length;R+=9,P+=6){v.set(r[R+0],r[R+1],r[R+2]),T.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),E.set(a[P+0],a[P+1]),C.set(a[P+2],a[P+3]),_.set(a[P+4],a[P+5]),M.copy(v).add(T).add(b).divideScalar(3);let L=g(M);y(E,P+0,v,L),y(C,P+2,T,L),y(_,P+4,b,L)}}function y(v,T,b,M){M<0&&v.x===1&&(a[T]=v.x-1),b.x===0&&b.z===0&&(a[T]=M/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,u;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),u=i[s]-a,u<0)o=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let f=i[s],d=i[s+1]-f,h=(a-f)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new de:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],a=[],o=new N,c=new Ct;for(let h=0;h<=e;h++){let x=h/e;s[h]=this.getTangentAt(x,new N)}r[0]=new N,a[0]=new N;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=u&&(u=f,i.set(1,0,0)),p<=u&&(u=p,i.set(0,1,0)),d<=u&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(vt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(o,x))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(vt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],h*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Da=class extends xi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new de){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=c-this.aX,h=u-this.aY;c=d*f-h*p+this.aX,u=d*p+h*f+this.aY}return i.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vu=class extends Da{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jd(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,u){s(a,o,u*(o-r),u*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,u,f,p){let d=(a-r)/u-(o-r)/(u+f)+(o-a)/f,h=(o-a)/f-(c-a)/(f+p)+(c-o)/p;d*=f,h*=f,s(a,o,d,h)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var N0=new N,D0=new N,dd=new jd,pd=new jd,md=new jd,yu=class extends xi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let u,f;this.closed||o>0?u=s[(o-1)%r]:(D0.subVectors(s[0],s[1]).add(s[0]),u=D0);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(N0.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=N0),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,x=Math.pow(u.distanceToSquared(p),h),y=Math.pow(p.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(f),h);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),dd.initNonuniformCatmullRom(u.x,p.x,d.x,f.x,x,y,g),pd.initNonuniformCatmullRom(u.y,p.y,d.y,f.y,x,y,g),md.initNonuniformCatmullRom(u.z,p.z,d.z,f.z,x,y,g)}else this.curveType==="catmullrom"&&(dd.initCatmullRom(u.x,p.x,d.x,f.x,this.tension),pd.initCatmullRom(u.y,p.y,d.y,f.y,this.tension),md.initCatmullRom(u.z,p.z,d.z,f.z,this.tension));return i.set(dd.calc(c),pd.calc(c),md.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function U0(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Ub(n,e){let t=1-n;return t*t*e}function kb(n,e){return 2*(1-n)*n*e}function Fb(n,e){return n*n*e}function Wo(n,e,t,i){return Ub(n,e)+kb(n,t)+Fb(n,i)}function Ob(n,e){let t=1-n;return t*t*t*e}function zb(n,e){let t=1-n;return 3*t*t*n*e}function Bb(n,e){return 3*(1-n)*n*n*e}function Gb(n,e){return n*n*n*e}function Xo(n,e,t,i,s){return Ob(n,e)+zb(n,t)+Bb(n,i)+Gb(n,s)}var rl=class extends xi{constructor(e=new de,t=new de,i=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xo(e,s.x,r.x,a.x,o.x),Xo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_u=class extends xi{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xo(e,s.x,r.x,a.x,o.x),Xo(e,s.y,r.y,a.y,o.y),Xo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends xi{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mu=class extends xi{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends xi{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Wo(e,s.x,r.x,a.x),Wo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Su=class extends xi{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Wo(e,s.x,r.x,a.x),Wo(e,s.y,r.y,a.y),Wo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(U0(o,c.x,u.x,f.x,p.x),U0(o,c.y,u.y,f.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Md=Object.freeze({__proto__:null,ArcCurve:vu,CatmullRomCurve3:yu,CubicBezierCurve:rl,CubicBezierCurve3:_u,EllipseCurve:Da,LineCurve:al,LineCurve3:Mu,QuadraticBezierCurve:ol,QuadraticBezierCurve3:Su,SplineCurve:ll}),Eu=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Md[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),u=c===0?0:1-a/c;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let u=0;u<c.length;u++){let f=c[u];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Md[s.type]().fromJSON(s))}return this}},cl=class extends Eu{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new al(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ol(this.currentPoint.clone(),new de(e,t),new de(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new rl(this.currentPoint.clone(),new de(e,t),new de(i,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ll(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+u,t+f,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let u=new Da(e,t,i,s,r,a,o,c);if(this.curves.length>0){let p=u.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(u);let f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pn=class extends cl{constructor(e){super(e),this.uuid=Gr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new cl().fromJSON(s))}return this}};function Hb(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Rg(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,u;if(i&&(r=$b(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let f=o,p=c;for(let d=t;d<s;d+=t){let h=n[d],x=n[d+1];h<o&&(o=h),x<c&&(c=x),h>f&&(f=h),x>p&&(p=x)}u=Math.max(f-o,p-c),u=u!==0?32767/u:0}return ul(r,a,t,o,c,u,0),a}function Rg(n,e,t,i,s){let r;if(s===sv(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=k0(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=k0(a/i|0,n[a],n[a+1],r);return r&&Ua(r,r.next)&&(fl(r),r=r.next),r}function kr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ua(t,t.next)||on(t.prev,t,t.next)===0)){if(fl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ul(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Kb(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,u=n.next;if(r?Wb(n,i,s,r):Vb(n)){e.push(c.i,n.i,u.i),fl(n),n=u.next,o=u.next;continue}if(n=u,n===o){a?a===1?(n=Xb(kr(n),e),ul(n,e,t,i,s,r,2)):a===2&&qb(n,e,t,i,s,r):ul(kr(n),e,t,i,s,r,1);break}}}function Vb(n){let e=n.prev,t=n,i=n.next;if(on(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,u=i.y,f=Math.min(s,r,a),p=Math.min(o,c,u),d=Math.max(s,r,a),h=Math.max(o,c,u),x=i.next;for(;x!==e;){if(x.x>=f&&x.x<=d&&x.y>=p&&x.y<=h&&Go(s,o,r,c,a,u,x.x,x.y)&&on(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Wb(n,e,t,i){let s=n.prev,r=n,a=n.next;if(on(s,r,a)>=0)return!1;let o=s.x,c=r.x,u=a.x,f=s.y,p=r.y,d=a.y,h=Math.min(o,c,u),x=Math.min(f,p,d),y=Math.max(o,c,u),g=Math.max(f,p,d),m=Sd(h,x,e,t,i),v=Sd(y,g,e,t,i),T=n.prevZ,b=n.nextZ;for(;T&&T.z>=m&&b&&b.z<=v;){if(T.x>=h&&T.x<=y&&T.y>=x&&T.y<=g&&T!==s&&T!==a&&Go(o,f,c,p,u,d,T.x,T.y)&&on(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=h&&b.x<=y&&b.y>=x&&b.y<=g&&b!==s&&b!==a&&Go(o,f,c,p,u,d,b.x,b.y)&&on(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=m;){if(T.x>=h&&T.x<=y&&T.y>=x&&T.y<=g&&T!==s&&T!==a&&Go(o,f,c,p,u,d,T.x,T.y)&&on(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=v;){if(b.x>=h&&b.x<=y&&b.y>=x&&b.y<=g&&b!==s&&b!==a&&Go(o,f,c,p,u,d,b.x,b.y)&&on(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Xb(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ua(i,s)&&Ig(i,t,t.next,s)&&hl(i,s)&&hl(s,i)&&(e.push(i.i,t.i,s.i),fl(t),fl(t.next),t=n=s),t=t.next}while(t!==n);return kr(t)}function qb(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tv(a,o)){let c=Pg(a,o);a=kr(a,a.next),c=kr(c,c.next),ul(a,e,t,i,s,r,0),ul(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function $b(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,u=Rg(n,o,c,i,!1);u===u.next&&(u.steiner=!0),s.push(ev(u))}s.sort(Yb);for(let r=0;r<s.length;r++)t=jb(s[r],t);return t}function Yb(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function jb(n,e){let t=Zb(n,e);if(!t)return e;let i=Pg(t,n);return kr(i,i.next),kr(t,t.next)}function Zb(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Ua(n,t))return t;do{if(Ua(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,u=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Cg(s<u?i:r,s,c,u,s<u?r:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);hl(t,n)&&(p<f||p===f&&(t.x>a.x||t.x===a.x&&Jb(a,t)))&&(a=t,f=p)}t=t.next}while(t!==o);return a}function Jb(n,e){return on(n.prev,n,e.prev)<0&&on(e.next,n,n.next)<0}function Kb(n,e,t,i){let s=n;do s.z===0&&(s.z=Sd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Qb(s)}function Qb(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let u=0;u<t&&(o++,a=a.nextZ,!!a);u++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Sd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ev(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Cg(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Go(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Cg(n,e,t,i,s,r,a,o)}function tv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!nv(n,e)&&(hl(n,e)&&hl(e,n)&&iv(n,e)&&(on(n.prev,n,e.prev)||on(n,e.prev,e))||Ua(n,e)&&on(n.prev,n,n.next)>0&&on(e.prev,e,e.next)>0)}function on(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ua(n,e){return n.x===e.x&&n.y===e.y}function Ig(n,e,t,i){let s=Zc(on(n,e,t)),r=Zc(on(n,e,i)),a=Zc(on(t,i,n)),o=Zc(on(t,i,e));return!!(s!==r&&a!==o||s===0&&jc(n,t,e)||r===0&&jc(n,i,e)||a===0&&jc(t,n,i)||o===0&&jc(t,e,i))}function jc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Zc(n){return n>0?1:n<0?-1:0}function nv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ig(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function hl(n,e){return on(n.prev,n,n.next)<0?on(n,e,n.next)>=0&&on(n,n.prev,e)>=0:on(n,e,n.prev)<0||on(n,n.next,e)<0}function iv(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Pg(n,e){let t=Ed(n.i,n.x,n.y),i=Ed(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function k0(n,e,t,i){let s=Ed(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ed(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sv(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var wd=class{static triangulate(e,t,i=2){return Hb(e,t,i)}},as=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];F0(e),O0(i,e);let a=e.length;t.forEach(F0);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,O0(i,t[c]);let o=wd.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function F0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function O0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var us=class n extends qt{constructor(e=new Pn([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let u=e[o];a(u)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function a(o){let c=[],u=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:h-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:rv,T,b=!1,M,E,C,_;if(m){T=m.getSpacedPoints(f),b=!0,d=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(f,ne),E=new N,C=new N,_=new N}d||(g=0,h=0,x=0,y=0);let R=o.extractPoints(u),P=R.shape,L=R.holes;if(!as.isClockWise(P)){P=P.reverse();for(let ne=0,oe=L.length;ne<oe;ne++){let ue=L[ne];as.isClockWise(ue)&&(L[ne]=ue.reverse())}}function G(ne){let ue=10000000000000001e-36,pe=ne[0];for(let be=1;be<=ne.length;be++){let tt=be%ne.length,je=ne[tt],rt=je.x-pe.x,ut=je.y-pe.y,k=rt*rt+ut*ut,Ft=Math.max(Math.abs(je.x),Math.abs(je.y),Math.abs(pe.x),Math.abs(pe.y)),_t=ue*Ft*Ft;if(k<=_t){ne.splice(tt,1),be--;continue}pe=je}}G(P),L.forEach(G);let D=L.length,U=P;for(let ne=0;ne<D;ne++){let oe=L[ne];P=P.concat(oe)}function q(ne,oe,ue){return oe||st("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(oe,ue)}let V=P.length;function Q(ne,oe,ue){let pe,be,tt,je=ne.x-oe.x,rt=ne.y-oe.y,ut=ue.x-ne.x,k=ue.y-ne.y,Ft=je*je+rt*rt,_t=je*k-rt*ut;if(Math.abs(_t)>Number.EPSILON){let I=Math.sqrt(Ft),S=Math.sqrt(ut*ut+k*k),H=oe.x-rt/I,$=oe.y+je/I,J=ue.x-k/S,me=ue.y+ut/S,xe=((J-H)*k-(me-$)*ut)/(je*k-rt*ut);pe=H+je*xe-ne.x,be=$+rt*xe-ne.y;let K=pe*pe+be*be;if(K<=2)return new de(pe,be);tt=Math.sqrt(K/2)}else{let I=!1;je>Number.EPSILON?ut>Number.EPSILON&&(I=!0):je<-Number.EPSILON?ut<-Number.EPSILON&&(I=!0):Math.sign(rt)===Math.sign(k)&&(I=!0),I?(pe=-rt,be=je,tt=Math.sqrt(Ft)):(pe=je,be=rt,tt=Math.sqrt(Ft/2))}return new de(pe/tt,be/tt)}let Y=[];for(let ne=0,oe=U.length,ue=oe-1,pe=ne+1;ne<oe;ne++,ue++,pe++)ue===oe&&(ue=0),pe===oe&&(pe=0),Y[ne]=Q(U[ne],U[ue],U[pe]);let ee=[],te,Oe=Y.concat();for(let ne=0,oe=D;ne<oe;ne++){let ue=L[ne];te=[];for(let pe=0,be=ue.length,tt=be-1,je=pe+1;pe<be;pe++,tt++,je++)tt===be&&(tt=0),je===be&&(je=0),te[pe]=Q(ue[pe],ue[tt],ue[je]);ee.push(te),Oe=Oe.concat(te)}let Ne;if(g===0)Ne=as.triangulateShape(U,L);else{let ne=[],oe=[];for(let ue=0;ue<g;ue++){let pe=ue/g,be=h*Math.cos(pe*Math.PI/2),tt=x*Math.sin(pe*Math.PI/2)+y;for(let je=0,rt=U.length;je<rt;je++){let ut=q(U[je],Y[je],tt);ye(ut.x,ut.y,-be),pe===0&&ne.push(ut)}for(let je=0,rt=D;je<rt;je++){let ut=L[je];te=ee[je];let k=[];for(let Ft=0,_t=ut.length;Ft<_t;Ft++){let I=q(ut[Ft],te[Ft],tt);ye(I.x,I.y,-be),pe===0&&k.push(I)}pe===0&&oe.push(k)}}Ne=as.triangulateShape(ne,oe)}let yt=Ne.length,bt=x+y;for(let ne=0;ne<V;ne++){let oe=d?q(P[ne],Oe[ne],bt):P[ne];b?(C.copy(M.normals[0]).multiplyScalar(oe.x),E.copy(M.binormals[0]).multiplyScalar(oe.y),_.copy(T[0]).add(C).add(E),ye(_.x,_.y,_.z)):ye(oe.x,oe.y,0)}for(let ne=1;ne<=f;ne++)for(let oe=0;oe<V;oe++){let ue=d?q(P[oe],Oe[oe],bt):P[oe];b?(C.copy(M.normals[ne]).multiplyScalar(ue.x),E.copy(M.binormals[ne]).multiplyScalar(ue.y),_.copy(T[ne]).add(C).add(E),ye(_.x,_.y,_.z)):ye(ue.x,ue.y,p/f*ne)}for(let ne=g-1;ne>=0;ne--){let oe=ne/g,ue=h*Math.cos(oe*Math.PI/2),pe=x*Math.sin(oe*Math.PI/2)+y;for(let be=0,tt=U.length;be<tt;be++){let je=q(U[be],Y[be],pe);ye(je.x,je.y,p+ue)}for(let be=0,tt=L.length;be<tt;be++){let je=L[be];te=ee[be];for(let rt=0,ut=je.length;rt<ut;rt++){let k=q(je[rt],te[rt],pe);b?ye(k.x,k.y+T[f-1].y,T[f-1].x+ue):ye(k.x,k.y,p+ue)}}}dt(),Z();function dt(){let ne=s.length/3;if(d){let oe=0,ue=V*oe;for(let pe=0;pe<yt;pe++){let be=Ne[pe];Ie(be[2]+ue,be[1]+ue,be[0]+ue)}oe=f+g*2,ue=V*oe;for(let pe=0;pe<yt;pe++){let be=Ne[pe];Ie(be[0]+ue,be[1]+ue,be[2]+ue)}}else{for(let oe=0;oe<yt;oe++){let ue=Ne[oe];Ie(ue[2],ue[1],ue[0])}for(let oe=0;oe<yt;oe++){let ue=Ne[oe];Ie(ue[0]+V*f,ue[1]+V*f,ue[2]+V*f)}}i.addGroup(ne,s.length/3-ne,0)}function Z(){let ne=s.length/3,oe=0;se(U,oe),oe+=U.length;for(let ue=0,pe=L.length;ue<pe;ue++){let be=L[ue];se(be,oe),oe+=be.length}i.addGroup(ne,s.length/3-ne,1)}function se(ne,oe){let ue=ne.length;for(;--ue>=0;){let pe=ue,be=ue-1;be<0&&(be=ne.length-1);for(let tt=0,je=f+g*2;tt<je;tt++){let rt=V*tt,ut=V*(tt+1),k=oe+pe+rt,Ft=oe+be+rt,_t=oe+be+ut,I=oe+pe+ut;ge(k,Ft,_t,I)}}}function ye(ne,oe,ue){c.push(ne),c.push(oe),c.push(ue)}function Ie(ne,oe,ue){We(ne),We(oe),We(ue);let pe=s.length/3,be=v.generateTopUV(i,s,pe-3,pe-2,pe-1);mt(be[0]),mt(be[1]),mt(be[2])}function ge(ne,oe,ue,pe){We(ne),We(oe),We(pe),We(oe),We(ue),We(pe);let be=s.length/3,tt=v.generateSideWallUV(i,s,be-6,be-3,be-2,be-1);mt(tt[0]),mt(tt[1]),mt(tt[3]),mt(tt[1]),mt(tt[2]),mt(tt[3])}function We(ne){s.push(c[ne*3+0]),s.push(c[ne*3+1]),s.push(c[ne*3+2])}function mt(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return av(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Md[s.type]().fromJSON(s)),new n(i,e.options)}},rv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],u=e[s*3],f=e[s*3+1];return[new de(r,a),new de(o,c),new de(u,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],u=e[i*3],f=e[i*3+1],p=e[i*3+2],d=e[s*3],h=e[s*3+1],x=e[s*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-f)<Math.abs(a-u)?[new de(a,1-c),new de(u,1-p),new de(d,1-x),new de(y,1-m)]:[new de(o,1-c),new de(f,1-p),new de(h,1-x),new de(g,1-m)]}};function av(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var dl=class n extends bu{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ka=class n extends qt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=vt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],u=[],f=1/t,p=new N,d=new de,h=new N,x=new N,y=new N,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,h.x=m*1,h.y=-g,h.z=m*0,y.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,h.x=m*1,h.y=-g,h.z=m*0,x.copy(h),h.x+=y.x,h.y+=y.y,h.z+=y.z,h.normalize(),c.push(h.x,h.y,h.z),y.copy(x)}for(let v=0;v<=t;v++){let T=i+v*f*s,b=Math.sin(T),M=Math.cos(T);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*b,p.y=e[E].y,p.z=e[E].x*M,a.push(p.x,p.y,p.z),d.x=v/t,d.y=E/(e.length-1),o.push(d.x,d.y);let C=c[3*E+0]*b,_=c[3*E+1],R=c[3*E+0]*M;u.push(C,_,R)}}for(let v=0;v<t;v++)for(let T=0;T<e.length-1;T++){let b=T+v*e.length,M=b,E=b+e.length,C=b+e.length+1,_=b+1;r.push(M,E,_),r.push(C,_,E)}this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("uv",new it(o,2)),this.setAttribute("normal",new it(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var oi=class n extends qt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),u=o+1,f=c+1,p=e/o,d=t/c,h=[],x=[],y=[],g=[];for(let m=0;m<f;m++){let v=m*d-a;for(let T=0;T<u;T++){let b=T*p-r;x.push(b,-v,0),y.push(0,0,1),g.push(T/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let T=v+u*m,b=v+u*(m+1),M=v+1+u*(m+1),E=v+1+u*m;h.push(T,b,E),h.push(b,M,E)}this.setIndex(h),this.setAttribute("position",new it(x,3)),this.setAttribute("normal",new it(y,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gi=class n extends qt{constructor(e=new Pn([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)u(e);else for(let f=0;f<e.length;f++)u(e[f]),this.addGroup(o,c,f),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(r,3)),this.setAttribute("uv",new it(a,2));function u(f){let p=s.length/3,d=f.extractPoints(t),h=d.shape,x=d.holes;as.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,m=x.length;g<m;g++){let v=x[g];as.isClockWise(v)===!0&&(x[g]=v.reverse())}let y=as.triangulateShape(h,x);for(let g=0,m=x.length;g<m;g++){let v=x[g];h=h.concat(v)}for(let g=0,m=h.length;g<m;g++){let v=h[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,m=y.length;g<m;g++){let v=y[g],T=v[0]+p,b=v[1]+p,M=v[2]+p;i.push(T,b,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ov(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function ov(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Ps=class n extends qt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),u=0,f=[],p=new N,d=new N,h=[],x=[],y=[],g=[];for(let m=0;m<=i;m++){let v=[],T=m/i,b=a+T*o,M=e*Math.cos(b),E=Math.sqrt(e*e-M*M),C=0;m===0&&a===0?C=.5/t:m===i&&c===Math.PI&&(C=-.5/t);for(let _=0;_<=t;_++){let R=_/t,P=s+R*r;p.x=-E*Math.cos(P),p.y=M,p.z=E*Math.sin(P),x.push(p.x,p.y,p.z),d.copy(p).normalize(),y.push(d.x,d.y,d.z),g.push(R+C,1-T),v.push(u++)}f.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let T=f[m][v+1],b=f[m][v],M=f[m+1][v],E=f[m+1][v+1];(m!==0||a>0)&&h.push(T,b,E),(m!==i-1||c<Math.PI)&&h.push(b,M,E)}this.setIndex(h),this.setAttribute("position",new it(x,3)),this.setAttribute("normal",new it(y,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fr=class n extends qt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],u=[],f=[],p=[],d=new N,h=new N,x=new N;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let m=0;m<=s;m++){let v=m/s*r;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),u.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),x.subVectors(h,d).normalize(),f.push(x.x,x.y,x.z),p.push(m/s),p.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let m=(s+1)*y+g-1,v=(s+1)*(y-1)+g-1,T=(s+1)*(y-1)+g,b=(s+1)*y+g;c.push(m,v,b),c.push(v,T,b)}this.setIndex(c),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Hr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(z0(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(z0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function qn(n){let e={};for(let t=0;t<n.length;t++){let i=Hr(n[t]);for(let s in i)e[s]=i[s]}return e}function z0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function lv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var Lg={clone:Hr,merge:qn},cv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Is{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cv,this.fragmentShader=uv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=lv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(s.value);break;case"v2":this.uniforms[i].value=new de().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new nn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ct().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wu=class extends Xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ls=class extends Is{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Wu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tu=class extends Is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Au=class extends Is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function va(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function gd(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var js=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ru=class extends js{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vd,endingEnd:vd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yd:r=e,o=2*t-i;break;case _d:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case yd:a=e,c=2*i-t;break;case _d:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let u=(i-t)*.5,f=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,x=(i-t)/(s-t),y=x*x,g=y*x,m=-d*g+2*d*y-d*x,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*x+1,T=(-1-h)*g+(1.5+h)*y+.5*x,b=h*g-h*y;for(let M=0;M!==o;++M)r[M]=m*a[f+M]+v*a[u+M]+T*a[c+M]+b*a[p+M];return r}},Cu=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,f=(i-t)/(s-t),p=1-f;for(let d=0;d!==o;++d)r[d]=a[u+d]*p+a[c+d]*f;return r}},Iu=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pu=class extends js{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let x=(i-t)/(s-t),y=1-x;for(let g=0;g!==o;++g)r[g]=a[u+g]*y+a[c+g]*x;return r}let d=o*2,h=e-1;for(let x=0;x!==o;++x){let y=a[u+x],g=a[c+x],m=h*d+x*2,v=p[m],T=p[m+1],b=e*d+x*2,M=f[b],E=f[b+1],C=fv(i,t,v,M,s);r[x]=Ng(C,y,T,E,g)}return r}};function Ng(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function hv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function fv(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Ng(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=hv(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var bi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=va(t,this.TimeBufferType),this.values=va(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:va(e.times,Array),values:va(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),gd(e.settings)&&(i.settings={inTangents:va(e.settings.inTangents,Array),outTangents:va(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qo:t=this.InterpolantFactoryMethodDiscrete;break;case cu:t=this.InterpolantFactoryMethodLinear;break;case Qc:t=this.InterpolantFactoryMethodSmooth;break;case bd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return cu;case this.InterpolantFactoryMethodSmooth:return Qc;case this.InterpolantFactoryMethodBezier:return bd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;gd(this.settings)&&(B0(this.settings.inTangents,e),B0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){st("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){st("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Qx(s))for(let o=0,c=s.length;o!==c;++o){let u=s[o];if(isNaN(u)){st("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,u=e[o],f=e[o+1];if(u!==f&&(o!==1||u!==e[0]))if(s)c=!0;else{let p=o*i,d=p-i,h=p+i;for(let x=0;x!==i;++x){let y=t[p+x];if(y!==t[d+x]||y!==t[h+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let p=o*i,d=a*i;for(let h=0;h!==i;++h)t[d+h]=t[p+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,u=0;u!==i;++u)t[c+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,gd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function B0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=cu;var Zs=class extends bi{constructor(e,t,i){super(e,t,i)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=qo;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Lu=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}};Lu.prototype.ValueTypeName="color";var Nu=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}};Nu.prototype.ValueTypeName="number";var Du=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),u=e*o;for(let f=u+o;u!==f;u+=4)Vn.slerpFlat(r,0,a,u-o,a,u,c);return r}},pl=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Du(this.times,this.values,this.getValueSize(),e)}};pl.prototype.ValueTypeName="quaternion";pl.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends bi{constructor(e,t,i){super(e,t,i)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=qo;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Uu=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}};Uu.prototype.ValueTypeName="vector";var ku=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=u.length;p<d;p+=2){let h=u[p],x=u[p+1];if(h.global&&(h.lastIndex=0),h.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dg=new ku,Fu=class{constructor(e){this.manager=e!==void 0?e:Dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Fu.DEFAULT_MATERIAL_NAME="__DEFAULT";var ml=class extends Un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fa=class extends ml{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xd=new Ct,G0=new N,H0=new N,Ou=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new La,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;G0.setFromMatrixPosition(e.matrixWorld),t.position.copy(G0),H0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(H0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){xd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(xd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===wa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(xd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jc=new N,Kc=new Vn,ss=new N,gl=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jc,Kc,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jc,Kc,ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Jc,Kc,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jc,Kc,ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ws=new N,V0=new de,W0=new de,Dn=class extends gl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z)}getViewSize(e,t){return this.getViewBounds(e,V0,W0),t.subVectors(W0,V0)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ho*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/u,s*=a.width/c,i*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ks=class extends gl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Td=class extends Ou{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oa=class extends ml{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new Td}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ya=-90,_a=1,zu=class extends Un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(ya,_a,e,t);s.layers=this.layers,this.add(s);let r=new Dn(ya,_a,e,t);r.layers=this.layers,this.add(r);let a=new Dn(ya,_a,e,t);a.layers=this.layers,this.add(a);let o=new Dn(ya,_a,e,t);o.layers=this.layers,this.add(o);let c=new Dn(ya,_a,e,t);c.layers=this.layers,this.add(c);let u=new Dn(ya,_a,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let u of t)this.remove(u);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,u,f]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,d,h),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Bu=class extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Jd="\\[\\]\\.:\\/",dv=new RegExp("["+Jd+"]","g"),Kd="[^"+Jd+"]",pv="[^"+Jd.replace("\\.","")+"]",mv=/((?:WC+[\/:])*)/.source.replace("WC",Kd),gv=/(WCOD+)?/.source.replace("WCOD",pv),xv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kd),bv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kd),vv=new RegExp("^"+mv+gv+xv+bv+"$"),yv=["material","materials","bones","map"],Ad=class{constructor(e,t,i){let s=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dv,"")}static parseTrackName(e){let t=vv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);yv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;st("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Ad;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wE=new Float32Array(1);var sp=class sp{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};sp.prototype.isMatrix2=!0;var Rd=sp;function Qd(n,e,t,i){let s=_v(i);switch(t){case Wd:return n*e;case Ju:return n*e/s.components*s.byteLength;case Ku:return n*e/s.components*s.byteLength;case ir:return n*e*2/s.components*s.byteLength;case Qu:return n*e*2/s.components*s.byteLength;case Xd:return n*e*3/s.components*s.byteLength;case Ii:return n*e*4/s.components*s.byteLength;case eh:return n*e*4/s.components*s.byteLength;case _l:case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sl:case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nh:case sh:return Math.max(n,16)*Math.max(e,8)/4;case th:case ih:return Math.max(n,8)*Math.max(e,8)/2;case rh:case ah:case lh:case ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oh:case wl:case uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wh:case Th:case Ah:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Rh:case Ch:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Tl:case Ih:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _v(n){switch(n){case ci:case Bd:return{byteLength:1,components:1};case Ga:case Gd:case Wi:return{byteLength:2,components:1};case ju:case Zu:return{byteLength:2,components:4};case Vi:case Yu:case Ci:return{byteLength:4,components:1};case Hd:case Vd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function n1(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Rv(n){let e=new WeakMap;function t(o,c){let u=o.array,f=o.usage,p=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),o.onUploadCallback();let h;if(u instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=n.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=n.SHORT;else if(u instanceof Uint32Array)h=n.UNSIGNED_INT;else if(u instanceof Int32Array)h=n.INT;else if(u instanceof Int8Array)h=n.BYTE;else if(u instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,c,u){let f=c.array,p=c.updateRanges;if(n.bindBuffer(u,o),p.length===0)n.bufferSubData(u,0,f);else{p.sort((h,x)=>h.start-x.start);let d=0;for(let h=1;h<p.length;h++){let x=p[d],y=p[h];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,p[d]=y)}p.length=d+1;for(let h=0,x=p.length;h<x;h++){let y=p[h];n.bufferSubData(u,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,c),u.version=o.version}}return{get:s,remove:r,update:a}}var Cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ov=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Hv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Vv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Kv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Qv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ey=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ny=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ry="gl_FragColor = linearToOutputTexel( gl_FragColor );",ay=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,cy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,py=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,my=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,by=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,_y=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,My=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ty=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ay=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ry=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Iy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Py=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ky=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,zy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,By=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ky=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Qy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,r_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,d_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,p_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,m_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,x_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,v_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,__=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,E_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,R_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,k_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,F_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,O_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,H_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,V_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,W_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Y_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Z_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,J_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,e2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,s2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,r2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,o2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:Cv,alphahash_pars_fragment:Iv,alphamap_fragment:Pv,alphamap_pars_fragment:Lv,alphatest_fragment:Nv,alphatest_pars_fragment:Dv,aomap_fragment:Uv,aomap_pars_fragment:kv,batching_pars_vertex:Fv,batching_vertex:Ov,begin_vertex:zv,beginnormal_vertex:Bv,bsdfs:Gv,iridescence_fragment:Hv,bumpmap_pars_fragment:Vv,clipping_planes_fragment:Wv,clipping_planes_pars_fragment:Xv,clipping_planes_pars_vertex:qv,clipping_planes_vertex:$v,color_fragment:Yv,color_pars_fragment:jv,color_pars_vertex:Zv,color_vertex:Jv,common:Kv,cube_uv_reflection_fragment:Qv,defaultnormal_vertex:ey,displacementmap_pars_vertex:ty,displacementmap_vertex:ny,emissivemap_fragment:iy,emissivemap_pars_fragment:sy,colorspace_fragment:ry,colorspace_pars_fragment:ay,envmap_fragment:oy,envmap_common_pars_fragment:ly,envmap_pars_fragment:cy,envmap_pars_vertex:uy,envmap_physical_pars_fragment:_y,envmap_vertex:hy,fog_vertex:fy,fog_pars_vertex:dy,fog_fragment:py,fog_pars_fragment:my,gradientmap_pars_fragment:gy,lightmap_pars_fragment:xy,lights_lambert_fragment:by,lights_lambert_pars_fragment:vy,lights_pars_begin:yy,lights_toon_fragment:My,lights_toon_pars_fragment:Sy,lights_phong_fragment:Ey,lights_phong_pars_fragment:wy,lights_physical_fragment:Ty,lights_physical_pars_fragment:Ay,lights_fragment_begin:Ry,lights_fragment_maps:Cy,lights_fragment_end:Iy,lightprobes_pars_fragment:Py,logdepthbuf_fragment:Ly,logdepthbuf_pars_fragment:Ny,logdepthbuf_pars_vertex:Dy,logdepthbuf_vertex:Uy,map_fragment:ky,map_pars_fragment:Fy,map_particle_fragment:Oy,map_particle_pars_fragment:zy,metalnessmap_fragment:By,metalnessmap_pars_fragment:Gy,morphinstance_vertex:Hy,morphcolor_vertex:Vy,morphnormal_vertex:Wy,morphtarget_pars_vertex:Xy,morphtarget_vertex:qy,normal_fragment_begin:$y,normal_fragment_maps:Yy,normal_pars_fragment:jy,normal_pars_vertex:Zy,normal_vertex:Jy,normalmap_pars_fragment:Ky,clearcoat_normal_fragment_begin:Qy,clearcoat_normal_fragment_maps:e_,clearcoat_pars_fragment:t_,iridescence_pars_fragment:n_,opaque_fragment:i_,packing:s_,premultiplied_alpha_fragment:r_,project_vertex:a_,dithering_fragment:o_,dithering_pars_fragment:l_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:u_,shadowmap_pars_fragment:h_,shadowmap_pars_vertex:f_,shadowmap_vertex:d_,shadowmask_pars_fragment:p_,skinbase_vertex:m_,skinning_pars_vertex:g_,skinning_vertex:x_,skinnormal_vertex:b_,specularmap_fragment:v_,specularmap_pars_fragment:y_,tonemapping_fragment:__,tonemapping_pars_fragment:M_,transmission_fragment:S_,transmission_pars_fragment:E_,uv_pars_fragment:w_,uv_pars_vertex:T_,uv_vertex:A_,worldpos_vertex:R_,background_vert:C_,background_frag:I_,backgroundCube_vert:P_,backgroundCube_frag:L_,cube_vert:N_,cube_frag:D_,depth_vert:U_,depth_frag:k_,distance_vert:F_,distance_frag:O_,equirect_vert:z_,equirect_frag:B_,linedashed_vert:G_,linedashed_frag:H_,meshbasic_vert:V_,meshbasic_frag:W_,meshlambert_vert:X_,meshlambert_frag:q_,meshmatcap_vert:$_,meshmatcap_frag:Y_,meshnormal_vert:j_,meshnormal_frag:Z_,meshphong_vert:J_,meshphong_frag:K_,meshphysical_vert:Q_,meshphysical_frag:e2,meshtoon_vert:t2,meshtoon_frag:n2,points_vert:i2,points_frag:s2,shadow_vert:r2,shadow_frag:a2,sprite_vert:o2,sprite_frag:l2},Te={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Pi={basic:{uniforms:qn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:qn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:qn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:qn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:qn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new et(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:qn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:qn([Te.points,Te.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:qn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:qn([Te.common,Te.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:qn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:qn([Te.sprite,Te.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:qn([Te.common,Te.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:qn([Te.lights,Te.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Pi.physical={uniforms:qn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var kh={r:0,b:0,g:0},c2=new Ct,i1=new lt;i1.set(-1,0,0,0,1,0,0,0,1);function u2(n,e,t,i,s,r){let a=new et(0),o=s===!0?0:1,c,u,f=null,p=0,d=null;function h(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let b=v.backgroundBlurriness>0;T=e.get(T,b)}return T}function x(v){let T=!1,b=h(v);b===null?g(a,o):b&&b.isColor&&(g(b,1),T=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(v,T){let b=h(T);b&&(b.isCubeTexture||b.mapping===vl)?(u===void 0&&(u=new pn(new ti(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Hr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=b,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(c2.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(i1),u.material.toneMapped=Tt.getTransfer(b.colorSpace)!==Bt,(f!==b||p!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=b,p=b.version,d=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new pn(new oi(2,2),new Xn({name:"BackgroundMaterial",uniforms:Hr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Tt.getTransfer(b.colorSpace)!==Bt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||p!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=b,p=b.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,T){v.getRGB(kh,Zd(n)),t.buffers.color.setClear(kh.r,kh.g,kh.b,T,r)}function m(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:x,addToRenderList:y,dispose:m}}function h2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(L,O,G,D,U){let q=!1,V=p(L,D,G,O);r!==V&&(r=V,u(r.object)),q=h(L,D,G,U),q&&x(L,D,G,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,b(L,O,G,D),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function u(L){return n.bindVertexArray(L)}function f(L){return n.deleteVertexArray(L)}function p(L,O,G,D){let U=D.wireframe===!0,q=i[O.id];q===void 0&&(q={},i[O.id]=q);let V=L.isInstancedMesh===!0?L.id:0,Q=q[V];Q===void 0&&(Q={},q[V]=Q);let Y=Q[G.id];Y===void 0&&(Y={},Q[G.id]=Y);let ee=Y[U];return ee===void 0&&(ee=d(c()),Y[U]=ee),ee}function d(L){let O=[],G=[],D=[];for(let U=0;U<t;U++)O[U]=0,G[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:D,object:L,attributes:{},index:null}}function h(L,O,G,D){let U=r.attributes,q=O.attributes,V=0,Q=G.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let te=U[Y],Oe=q[Y];if(Oe===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Oe=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(Oe=L.instanceColor)),te===void 0||te.attribute!==Oe||Oe&&te.data!==Oe.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function x(L,O,G,D){let U={},q=O.attributes,V=0,Q=G.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let te=q[Y];te===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(te=L.instanceColor));let Oe={};Oe.attribute=te,te&&te.data&&(Oe.data=te.data),U[Y]=Oe,V++}r.attributes=U,r.attributesNum=V,r.index=D}function y(){let L=r.newAttributes;for(let O=0,G=L.length;O<G;O++)L[O]=0}function g(L){m(L,0)}function m(L,O){let G=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;G[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),U[L]!==O&&(n.vertexAttribDivisor(L,O),U[L]=O)}function v(){let L=r.newAttributes,O=r.enabledAttributes;for(let G=0,D=O.length;G<D;G++)O[G]!==L[G]&&(n.disableVertexAttribArray(G),O[G]=0)}function T(L,O,G,D,U,q,V){V===!0?n.vertexAttribIPointer(L,O,G,U,q):n.vertexAttribPointer(L,O,G,D,U,q)}function b(L,O,G,D){y();let U=D.attributes,q=G.getAttributes(),V=O.defaultAttributeValues;for(let Q in q){let Y=q[Q];if(Y.location>=0){let ee=U[Q];if(ee===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor)),ee!==void 0){let te=ee.normalized,Oe=ee.itemSize,Ne=e.get(ee);if(Ne===void 0)continue;let yt=Ne.buffer,bt=Ne.type,dt=Ne.bytesPerElement,Z=bt===n.INT||bt===n.UNSIGNED_INT||ee.gpuType===Yu;if(ee.isInterleavedBufferAttribute){let se=ee.data,ye=se.stride,Ie=ee.offset;if(se.isInstancedInterleavedBuffer){for(let ge=0;ge<Y.locationSize;ge++)m(Y.location+ge,se.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ge=0;ge<Y.locationSize;ge++)g(Y.location+ge);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let ge=0;ge<Y.locationSize;ge++)T(Y.location+ge,Oe/Y.locationSize,bt,te,ye*dt,(Ie+Oe/Y.locationSize*ge)*dt,Z)}else{if(ee.isInstancedBufferAttribute){for(let se=0;se<Y.locationSize;se++)m(Y.location+se,ee.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let se=0;se<Y.locationSize;se++)g(Y.location+se);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let se=0;se<Y.locationSize;se++)T(Y.location+se,Oe/Y.locationSize,bt,te,Oe*dt,Oe/Y.locationSize*se*dt,Z)}}else if(V!==void 0){let te=V[Q];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(Y.location,te);break;case 3:n.vertexAttrib3fv(Y.location,te);break;case 4:n.vertexAttrib4fv(Y.location,te);break;default:n.vertexAttrib1fv(Y.location,te)}}}}v()}function M(){R();for(let L in i){let O=i[L];for(let G in O){let D=O[G];for(let U in D){let q=D[U];for(let V in q)f(q[V].object),delete q[V];delete D[U]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let G in O){let D=O[G];for(let U in D){let q=D[U];for(let V in q)f(q[V].object),delete q[V];delete D[U]}}delete i[L.id]}function C(L){for(let O in i){let G=i[O];for(let D in G){let U=G[D];if(U[L.id]===void 0)continue;let q=U[L.id];for(let V in q)f(q[V].object),delete q[V];delete U[L.id]}}}function _(L){for(let O in i){let G=i[O],D=L.isInstancedMesh===!0?L.id:0,U=G[D];if(U!==void 0){for(let q in U){let V=U[q];for(let Q in V)f(V[Q].object),delete V[Q];delete U[q]}delete G[D],Object.keys(G).length===0&&delete i[O]}}}function R(){P(),a=!0,r!==s&&(r=s,u(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function f2(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let h=0;h<f;h++)d+=u[h];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Ii&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let _=C===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ci&&C!==Ci&&!_&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",f=c(u);f!==u&&(Je("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:b,maxSamples:M,samples:E}}function p2(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Oi,o=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||i!==0||s;return s=d,i=p.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=f(p,d,0)},this.setState=function(p,d,h){let x=p.clippingPlanes,y=p.clipIntersection,g=p.clipShadows,m=n.get(p);if(!s||x===null||x.length===0||r&&!g)r?f(null):u();else{let v=r?0:i,T=v*4,b=m.clippingState||null;c.value=b,b=f(x,d,T,h);for(let M=0;M!==T;++M)b[M]=t[M];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(p,d,h,x){let y=p!==null?p.length:0,g=null;if(y!==0){if(g=c.value,x!==!0||g===null){let m=h+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,b=h;T!==y;++T,b+=4)a.copy(p[T]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Wa=4,m2=6,g2=20,x2=256,Al=new Ks,Ug=new et,rp=null,ap=0,op=0,lp=!1,b2=new N,Vr=new N,Oh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=b2}=r;rp=this._renderer.getRenderTarget(),ap=this._renderer.getActiveCubeFace(),op=this._renderer.getActiveMipmapLevel(),lp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Og(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(rp,ap,op),this._renderer.xr.enabled=lp,e.scissorTest=!1,Va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===tr||e.mapping===Br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rp=this._renderer.getRenderTarget(),ap=this._renderer.getActiveCubeFace(),op=this._renderer.getActiveMipmapLevel(),lp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Wi,format:Ii,colorSpace:$o,depthBuffer:!1},s=kg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kg(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=v2(r)),this._blurMaterial=_2(r,e,t),this._ggxMaterial=y2(r,e,t)}return s}_compileMaterial(e){let t=new pn(new qt,e);this._renderer.compile(t,Al)}_sceneToCubeUV(e,t,i,s,r){let c=new Dn(90,1,t,i),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,d=p.autoClear,h=p.toneMapping;p.getClearColor(Ug),p.toneMapping=Hi,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new pn(new ti,new ei({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,g=y.material,m=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,m=!0):(g.color.copy(Ug),m=!0);for(let T=0;T<6;T++){let b=T%3;b===0?(c.up.set(0,u[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[T],r.y,r.z)):b===1?(c.up.set(0,0,u[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[T],r.z)):(c.up.set(0,u[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[T]));let M=this._cubeSize;Va(s,b*M,T>2?M:0,M,M),p.setRenderTarget(s),m&&p.render(y,c),p.render(e,c)}p.toneMapping=h,p.autoClear=d,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===tr||e.mapping===Br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Og()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fg());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Va(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Al)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,u=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),p=Math.sqrt(u*u-f*f),d=u*1.25,h=p*d,{_lodMax:x}=this,y=this._sizeLods[i],g=3*y*(i>x-Wa?i-x+Wa:0),m=4*(this._cubeSize-y);c.envMap.value=e.texture,c.roughness.value=h,c.mipInt.value=x-t,Va(r,g,m,3*y,2*y),s.setRenderTarget(r),s.render(o,Al),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-i,Va(e,g,m,3*y,2*y),s.setRenderTarget(e),s.render(o,Al)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let u=o.uniforms;u.envMap.value=e.texture,u.sigma.value=r,u.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],p=3*f*(s>this._lodMax-Wa?s-this._lodMax+Wa:0),d=4*(this._cubeSize-f);Va(t,p,d,3*f,2*f),a.setRenderTarget(t),a.render(c,Al)}};function v2(n){let e=[],t=[],i=n,s=n-Wa+1+m2;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),c=-o,u=1+o,f=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,d=6,h=3,x=new Float32Array(h*d*p),y=new Float32Array(h*d*p);for(let m=0;m<p;m++){let v=m%3*2/3-1,T=m>2?0:-1,b=[v,T,0,v+2/3,T,0,v+2/3,T+1,0,v,T,0,v+2/3,T+1,0,v,T+1,0];x.set(b,h*d*m);for(let M=0;M<d;M++){let E=f[M*2]*2-1,C=f[M*2+1]*2-1;m===0?Vr.set(1,C,E):m===1?Vr.set(-E,1,-C):m===2?Vr.set(-E,C,1):m===3?Vr.set(-1,C,-E):m===4?Vr.set(-E,-1,C):Vr.set(E,C,-1),Vr.toArray(y,(m*d+M)*h)}}let g=new qt;g.setAttribute("position",new Kn(x,h)),g.setAttribute("outputDirection",new Kn(y,h)),t.push(new pn(g,null)),i>Wa&&i--}return{lodMeshes:t,sizeLods:e}}function kg(n,e,t){let i=new Wn(n,e,t);return i.texture.mapping=vl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Va(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function y2(n,e,t){return new Xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:x2,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Gh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function _2(n,e,t){return new Xn({name:"SphericalGaussianBlur",defines:{SAMPLES:g2,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Gh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Fg(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Og(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Gh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var zh=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new il(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ti(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:hs});r.uniforms.tEquirect.value=t;let a=new pn(s,r),o=t.minFilter;return t.minFilter===fs&&(t.minFilter=Sn),new zu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function M2(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===Xu||h===qu)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let y=new zh(x.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",u),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let h=d.mapping,x=h===Xu||h===qu,y=h===tr||h===Br;if(x||y){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Oh(n)),g=x?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return x&&v&&v.height>0||y&&v&&c(v)?(i===null&&(i=new Oh(n)),g=x?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function o(d,h){return h===Xu?d.mapping=tr:h===qu&&(d.mapping=Br),d}function c(d){let h=0,x=6;for(let y=0;y<x;y++)d[y]!==void 0&&h++;return h===x}function u(d){let h=d.target;h.removeEventListener("dispose",u);let x=e.get(h);x!==void 0&&(e.delete(h),x.dispose())}function f(d){let h=d.target;h.removeEventListener("dispose",f);let x=t.get(h);x!==void 0&&(t.delete(h),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function S2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Dr("WebGLRenderer: "+i+" extension not supported."),s}}}function E2(n,e,t,i){let s={},r=new WeakMap;function a(p){let d=p.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete s[d.id];let h=r.get(d);h&&(e.remove(h),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(p,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(p){let d=p.attributes;for(let h in d)e.update(d[h],n.ARRAY_BUFFER)}function u(p){let d=[],h=p.index,x=p.attributes.position,y=0;if(x===void 0)return;if(h!==null){let v=h.array;y=h.version;for(let T=0,b=v.length;T<b;T+=3){let M=v[T+0],E=v[T+1],C=v[T+2];d.push(M,E,E,C,C,M)}}else{let v=x.array;y=x.version;for(let T=0,b=v.length/3-1;T<b;T+=3){let M=T+0,E=T+1,C=T+2;d.push(M,E,E,C,C,M)}}let g=new(x.count>=65535?el:Qo)(d,1);g.version=y;let m=r.get(p);m&&e.remove(m),r.set(p,g)}function f(p){let d=r.get(p);if(d){let h=p.index;h!==null&&d.version<h.version&&u(p)}else u(p);return r.get(p)}return{get:o,update:c,getWireframeAttribute:f}}function w2(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,d){n.drawElements(i,d,r,p*a),t.update(d,i,1)}function u(p,d,h){h!==0&&(n.drawElementsInstanced(i,d,r,p*a,h),t.update(d,i,h))}function f(p,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,h);let y=0;for(let g=0;g<h;g++)y+=d[g];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=f}function T2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function A2(n,e,t){let i=new WeakMap,s=new nn;function r(a,o,c){let u=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,d=i.get(o);if(d===void 0||d.count!==p){let R=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;h===!0&&(T=1),x===!0&&(T=2),y===!0&&(T=3);let b=o.attributes.position.count*T,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*M*4*p),C=new Zo(E,b,M,p);C.type=Ci,C.needsUpdate=!0;let _=T*4;for(let P=0;P<p;P++){let L=g[P],O=m[P],G=v[P],D=b*M*4*P;for(let U=0;U<L.count;U++){let q=U*_;h===!0&&(s.fromBufferAttribute(L,U),E[D+q+0]=s.x,E[D+q+1]=s.y,E[D+q+2]=s.z,E[D+q+3]=0),x===!0&&(s.fromBufferAttribute(O,U),E[D+q+4]=s.x,E[D+q+5]=s.y,E[D+q+6]=s.z,E[D+q+7]=0),y===!0&&(s.fromBufferAttribute(G,U),E[D+q+8]=s.x,E[D+q+9]=s.y,E[D+q+10]=s.z,E[D+q+11]=G.itemSize===4?s.w:1)}}d={count:p,texture:C,size:new de(b,M)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let y=0;y<u.length;y++)h+=u[y];let x=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",u)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function R2(n,e,t,i,s){let r=new WeakMap;function a(u){let f=s.render.frame,p=u.geometry,d=e.get(u,p);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==f&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let h=u.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return d}function o(){r=new WeakMap}function c(u){let f=u.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var C2={[Nd]:"LINEAR_TONE_MAPPING",[Dd]:"REINHARD_TONE_MAPPING",[Ud]:"CINEON_TONE_MAPPING",[bl]:"ACES_FILMIC_TONE_MAPPING",[Fd]:"AGX_TONE_MAPPING",[Od]:"NEUTRAL_TONE_MAPPING",[kd]:"CUSTOM_TONE_MAPPING"};function I2(n,e,t,i,s,r){let a=new Wn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,u=new qt;u.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new it([0,2,0,0,2,0],2));let f=new wu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new pn(u,f),d=new Ks(-1,1,1,-1,0,1),h=null,x=null,y=!1,g,m=null,v=[],T=!1;this.setSize=function(b,M){a.setSize(b,M),o!==null&&o.setSize(b,M),c!==null&&c.setSize(b,M);for(let E=0;E<v.length;E++){let C=v[E];C.setSize&&C.setSize(b,M)}},this.setEffects=function(b){v=b,T=v.length>0&&v[0].isRenderPass===!0;let M=a.width,E=a.height;v.length>0&&o===null&&(o=new Wn(M,E,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),c=new Wn(M,E,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<v.length;C++){let _=v[C];_.setSize&&_.setSize(M,E)}},this.begin=function(b,M){if(y||b.toneMapping===Hi&&v.length===0)return!1;if(m=M,M!==null){let E=M.width,C=M.height;(a.width!==E||a.height!==C)&&this.setSize(E,C)}return T===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Hi,!0},this.hasRenderPass=function(){return T},this.end=function(b,M){b.toneMapping=g,y=!0;let E=a,C=o;for(let _=0;_<v.length;_++){let R=v[_];R.enabled!==!1&&(R.render(b,C,E,M),R.needsSwap!==!1&&(E=C,C=C===o?c:o))}if(h!==b.outputColorSpace||x!==b.toneMapping){h=b.outputColorSpace,x=b.toneMapping,f.defines={},Tt.getTransfer(h)===Bt&&(f.defines.SRGB_TRANSFER="");let _=C2[x];_&&(f.defines[_]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(m),b.render(p,d),m=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var s1=new Qn,hp=new Ys(1,1),r1=new Zo,a1=new fu,o1=new il,zg=[],Bg=[],Gg=new Float32Array(16),Hg=new Float32Array(9),Vg=new Float32Array(4);function qa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=zg[s];if(r===void 0&&(r=new Float32Array(s),zg[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function En(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hh(n,e){let t=Bg[e];t===void 0&&(t=new Int32Array(e),Bg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function P2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function L2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2fv(this.addr,e),wn(t,e)}}function N2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;n.uniform3fv(this.addr,e),wn(t,e)}}function D2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4fv(this.addr,e),wn(t,e)}}function U2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(En(t,i))return;Vg.set(i),n.uniformMatrix2fv(this.addr,!1,Vg),wn(t,i)}}function k2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(En(t,i))return;Hg.set(i),n.uniformMatrix3fv(this.addr,!1,Hg),wn(t,i)}}function F2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(En(t,i))return;Gg.set(i),n.uniformMatrix4fv(this.addr,!1,Gg),wn(t,i)}}function O2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function z2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2iv(this.addr,e),wn(t,e)}}function B2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3iv(this.addr,e),wn(t,e)}}function G2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4iv(this.addr,e),wn(t,e)}}function H2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function V2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2uiv(this.addr,e),wn(t,e)}}function W2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3uiv(this.addr,e),wn(t,e)}}function X2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4uiv(this.addr,e),wn(t,e)}}function q2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(hp.compareFunction=t.isReversedDepthBuffer()?Nh:Lh,r=hp):r=s1,t.setTexture2D(e||r,s)}function $2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||a1,s)}function Y2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||o1,s)}function j2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||r1,s)}function Z2(n){switch(n){case 5126:return P2;case 35664:return L2;case 35665:return N2;case 35666:return D2;case 35674:return U2;case 35675:return k2;case 35676:return F2;case 5124:case 35670:return O2;case 35667:case 35671:return z2;case 35668:case 35672:return B2;case 35669:case 35673:return G2;case 5125:return H2;case 36294:return V2;case 36295:return W2;case 36296:return X2;case 35678:case 36198:case 36298:case 36306:case 35682:return q2;case 35679:case 36299:case 36307:return $2;case 35680:case 36300:case 36308:case 36293:return Y2;case 36289:case 36303:case 36311:case 36292:return j2}}function J2(n,e){n.uniform1fv(this.addr,e)}function K2(n,e){let t=qa(e,this.size,2);n.uniform2fv(this.addr,t)}function Q2(n,e){let t=qa(e,this.size,3);n.uniform3fv(this.addr,t)}function eM(n,e){let t=qa(e,this.size,4);n.uniform4fv(this.addr,t)}function tM(n,e){let t=qa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function nM(n,e){let t=qa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function iM(n,e){let t=qa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function sM(n,e){n.uniform1iv(this.addr,e)}function rM(n,e){n.uniform2iv(this.addr,e)}function aM(n,e){n.uniform3iv(this.addr,e)}function oM(n,e){n.uniform4iv(this.addr,e)}function lM(n,e){n.uniform1uiv(this.addr,e)}function cM(n,e){n.uniform2uiv(this.addr,e)}function uM(n,e){n.uniform3uiv(this.addr,e)}function hM(n,e){n.uniform4uiv(this.addr,e)}function fM(n,e,t){let i=this.cache,s=e.length,r=Hh(t,s);En(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=hp:a=s1;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function dM(n,e,t){let i=this.cache,s=e.length,r=Hh(t,s);En(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||a1,r[a])}function pM(n,e,t){let i=this.cache,s=e.length,r=Hh(t,s);En(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o1,r[a])}function mM(n,e,t){let i=this.cache,s=e.length,r=Hh(t,s);En(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||r1,r[a])}function gM(n){switch(n){case 5126:return J2;case 35664:return K2;case 35665:return Q2;case 35666:return eM;case 35674:return tM;case 35675:return nM;case 35676:return iM;case 5124:case 35670:return sM;case 35667:case 35671:return rM;case 35668:case 35672:return aM;case 35669:case 35673:return oM;case 5125:return lM;case 36294:return cM;case 36295:return uM;case 36296:return hM;case 35678:case 36198:case 36298:case 36306:case 35682:return fM;case 35679:case 36299:case 36307:return dM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return mM}}var fp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Z2(t.type)}},dp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gM(t.type)}},pp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},cp=/(\w+)(\])?(\[|\.)?/g;function Wg(n,e){n.seq.push(e),n.map[e.id]=e}function xM(n,e,t){let i=n.name,s=i.length;for(cp.lastIndex=0;;){let r=cp.exec(i),a=cp.lastIndex,o=r[1],c=r[2]==="]",u=r[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===s){Wg(t,u===void 0?new fp(o,n,e):new dp(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new pp(o),Wg(t,p)),t=p}}}var Xa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);xM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Xg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var bM=37297,vM=0;function yM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var qg=new lt;function _M(n){Tt._getMatrix(qg,Tt.workingColorSpace,n);let e=`mat3( ${qg.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(n)){case Yo:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $g(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+yM(n.getShaderSource(e),o)}else return r}function MM(n,e){let t=_M(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var SM={[Nd]:"Linear",[Dd]:"Reinhard",[Ud]:"Cineon",[bl]:"ACESFilmic",[Fd]:"AgX",[Od]:"Neutral",[kd]:"Custom"};function EM(n,e){let t=SM[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fh=new N;function wM(){Tt.getLuminanceCoefficients(Fh);let n=Fh.x.toFixed(4),e=Fh.y.toFixed(4),t=Fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cl).join(`
`)}function AM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function RM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Cl(n){return n!==""}function Yg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var CM=/^[ \t]*#include +<([\w\d./]+)>/gm;function mp(n){return n.replace(CM,PM)}var IM=new Map;function PM(n,e){let t=Ke[e];if(t===void 0){let i=IM.get(e);if(i!==void 0)t=Ke[i],Je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return mp(t)}var LM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zg(n){return n.replace(LM,NM)}function NM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var DM={[Or]:"SHADOWMAP_TYPE_PCF",[za]:"SHADOWMAP_TYPE_VSM"};function UM(n){return DM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kM={[tr]:"ENVMAP_TYPE_CUBE",[Br]:"ENVMAP_TYPE_CUBE",[vl]:"ENVMAP_TYPE_CUBE_UV"};function FM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":kM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var OM={[Br]:"ENVMAP_MODE_REFRACTION"};function zM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":OM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var BM={[Wu]:"ENVMAP_BLENDING_MULTIPLY",[ug]:"ENVMAP_BLENDING_MIX",[hg]:"ENVMAP_BLENDING_ADD"};function GM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":BM[n.combine]||"ENVMAP_BLENDING_NONE"}function HM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function VM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=UM(t),u=FM(t),f=zM(t),p=GM(t),d=HM(t),h=TM(t),x=AM(r),y=s.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cl).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cl).join(`
`),m.length>0&&(m+=`
`)):(g=[Jg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cl).join(`
`),m=[Jg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Hi?EM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,MM("linearToOutputTexel",t.outputColorSpace),wM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cl).join(`
`)),a=mp(a),a=Yg(a,t),a=jg(a,t),o=mp(o),o=Yg(o,t),o=jg(o,t),a=Zg(a),o=Zg(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=v+g+a,b=v+m+o,M=Xg(s,s.VERTEX_SHADER,T),E=Xg(s,s.FRAGMENT_SHADER,b);s.attachShader(y,M),s.attachShader(y,E),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(L){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(y)||"",G=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(E)||"",U=O.trim(),q=G.trim(),V=D.trim(),Q=!0,Y=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,M,E);else{let ee=$g(s,M,"vertex"),te=$g(s,E,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+ee+`
`+te)}else U!==""?Je("WebGLProgram: Program Info Log:",U):(q===""||V==="")&&(Y=!1);Y&&(L.diagnostics={runnable:Q,programLog:U,vertexShader:{log:q,prefix:g},fragmentShader:{log:V,prefix:m}})}s.deleteShader(M),s.deleteShader(E),_=new Xa(s,y),R=RM(s,y)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(y,bM)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=E,this}var WM=0,gp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xp(e),t.set(e,i)),i}},xp=class{constructor(e){this.id=WM++,this.code=e,this.usedTimes=0}};function XM(n){return n===ir||n===wl||n===Tl}function qM(n,e,t,i,s,r){let a=new Jo,o=new gp,c=new Set,u=[],f=new Map,p=i.logarithmicDepthBuffer,d=i.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function y(_,R,P,L,O,G){let D=L.fog,U=O.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Q=e.get(_.envMap||q,V),Y=Q&&Q.mapping===vl?Q.image.height:null,ee=h[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&Je("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let te=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Oe=te!==void 0?te.length:0,Ne=0;U.morphAttributes.position!==void 0&&(Ne=1),U.morphAttributes.normal!==void 0&&(Ne=2),U.morphAttributes.color!==void 0&&(Ne=3);let yt,bt,dt,Z;if(ee){let Wt=Pi[ee];yt=Wt.vertexShader,bt=Wt.fragmentShader}else{yt=_.vertexShader,bt=_.fragmentShader;let Wt=o.getVertexShaderStage(_),Ot=o.getFragmentShaderStage(_);o.update(_,Wt,Ot),dt=Wt.id,Z=Ot.id}let se=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Ie=O.isInstancedMesh===!0,ge=O.isBatchedMesh===!0,We=!!_.map,mt=!!_.matcap,ne=!!Q,oe=!!_.aoMap,ue=!!_.lightMap,pe=!!_.bumpMap&&_.wireframe===!1,be=!!_.normalMap,tt=!!_.displacementMap,je=!!_.emissiveMap,rt=!!_.metalnessMap,ut=!!_.roughnessMap,k=_.anisotropy>0,Ft=_.clearcoat>0,_t=_.dispersion>0,I=_.retroreflectivity>0,S=_.iridescence>0,H=_.sheen>0,$=_.transmission>0,J=k&&!!_.anisotropyMap,me=Ft&&!!_.clearcoatMap,xe=Ft&&!!_.clearcoatNormalMap,K=Ft&&!!_.clearcoatRoughnessMap,re=S&&!!_.iridescenceMap,_e=S&&!!_.iridescenceThicknessMap,Xe=H&&!!_.sheenColorMap,we=H&&!!_.sheenRoughnessMap,Me=!!_.specularMap,qe=!!_.specularColorMap,nt=!!_.specularIntensityMap,pt=$&&!!_.transmissionMap,z=$&&!!_.thicknessMap,Se=!!_.gradientMap,ie=!!_.alphaMap,Ee=_.alphaTest>0,Pe=!!_.alphaHash,ae=!!_.extensions,$e=Hi;_.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&($e=n.toneMapping);let He={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:yt,fragmentShader:bt,defines:_.defines,customVertexShaderID:dt,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ge,batchingColor:ge&&O._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&O.instanceColor!==null,instancingMorph:Ie&&O.morphTexture!==null,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:We,matcap:mt,envMap:ne,envMapMode:ne&&Q.mapping,envMapCubeUVHeight:Y,aoMap:oe,lightMap:ue,bumpMap:pe,normalMap:be,displacementMap:tt,emissiveMap:je,normalMapObjectSpace:be&&_.normalMapType===pg,normalMapTangentSpace:be&&_.normalMapType===Ph,packedNormalMap:be&&_.normalMapType===Ph&&XM(_.normalMap.format),metalnessMap:rt,roughnessMap:ut,anisotropy:k,anisotropyMap:J,clearcoat:Ft,clearcoatMap:me,clearcoatNormalMap:xe,clearcoatRoughnessMap:K,dispersion:_t,retroreflection:I,iridescence:S,iridescenceMap:re,iridescenceThicknessMap:_e,sheen:H,sheenColorMap:Xe,sheenRoughnessMap:we,specularMap:Me,specularColorMap:qe,specularIntensityMap:nt,transmission:$,transmissionMap:pt,thicknessMap:z,gradientMap:Se,opaque:_.transparent===!1&&_.blending===Ba&&_.alphaToCoverage===!1,alphaMap:ie,alphaTest:Ee,alphaHash:Pe,combine:_.combine,mapUv:We&&x(_.map.channel),aoMapUv:oe&&x(_.aoMap.channel),lightMapUv:ue&&x(_.lightMap.channel),bumpMapUv:pe&&x(_.bumpMap.channel),normalMapUv:be&&x(_.normalMap.channel),displacementMapUv:tt&&x(_.displacementMap.channel),emissiveMapUv:je&&x(_.emissiveMap.channel),metalnessMapUv:rt&&x(_.metalnessMap.channel),roughnessMapUv:ut&&x(_.roughnessMap.channel),anisotropyMapUv:J&&x(_.anisotropyMap.channel),clearcoatMapUv:me&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:we&&x(_.sheenRoughnessMap.channel),specularMapUv:Me&&x(_.specularMap.channel),specularColorMapUv:qe&&x(_.specularColorMap.channel),specularIntensityMapUv:nt&&x(_.specularIntensityMap.channel),transmissionMapUv:pt&&x(_.transmissionMap.channel),thicknessMapUv:z&&x(_.thicknessMap.channel),alphaMapUv:ie&&x(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(be||k),vertexNormals:!!U.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!U.attributes.uv&&(We||ie),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ye,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Oe,morphTextureStride:Ne,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:We&&_.map.isVideoTexture===!0&&Tt.getTransfer(_.map.colorSpace)===Bt,decodeVideoTextureEmissive:je&&_.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(_.emissiveMap.colorSpace)===Bt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===li,flipSided:_.side===ni,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function g(_){let R=[];if(_.shaderID?R.push(_.shaderID):(R.push(_.customVertexShaderID),R.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)R.push(P),R.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(R,_),v(R,_),R.push(n.outputColorSpace)),R.push(_.customProgramCacheKey),R.join()}function m(_,R){_.push(R.precision),_.push(R.outputColorSpace),_.push(R.envMapMode),_.push(R.envMapCubeUVHeight),_.push(R.mapUv),_.push(R.alphaMapUv),_.push(R.lightMapUv),_.push(R.aoMapUv),_.push(R.bumpMapUv),_.push(R.normalMapUv),_.push(R.displacementMapUv),_.push(R.emissiveMapUv),_.push(R.metalnessMapUv),_.push(R.roughnessMapUv),_.push(R.anisotropyMapUv),_.push(R.clearcoatMapUv),_.push(R.clearcoatNormalMapUv),_.push(R.clearcoatRoughnessMapUv),_.push(R.iridescenceMapUv),_.push(R.iridescenceThicknessMapUv),_.push(R.sheenColorMapUv),_.push(R.sheenRoughnessMapUv),_.push(R.specularMapUv),_.push(R.specularColorMapUv),_.push(R.specularIntensityMapUv),_.push(R.transmissionMapUv),_.push(R.thicknessMapUv),_.push(R.combine),_.push(R.fogExp2),_.push(R.sizeAttenuation),_.push(R.morphTargetsCount),_.push(R.morphAttributeCount),_.push(R.numSunLights),_.push(R.numDirLights),_.push(R.numPointLights),_.push(R.numSpotLights),_.push(R.numSpotLightMaps),_.push(R.numHemiLights),_.push(R.numRectAreaLights),_.push(R.numSunLightShadows),_.push(R.numDirLightShadows),_.push(R.numPointLightShadows),_.push(R.numSpotLightShadows),_.push(R.numSpotLightShadowsWithMaps),_.push(R.numLightProbes),_.push(R.shadowMapType),_.push(R.toneMapping),_.push(R.numClippingPlanes),_.push(R.numClipIntersection),_.push(R.depthPacking)}function v(_,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function T(_){let R=h[_.type],P;if(R){let L=Pi[R];P=Lg.clone(L.uniforms)}else P=_.uniforms;return P}function b(_,R){let P=f.get(R);return P!==void 0?++P.usedTimes:(P=new VM(n,R,_,s),u.push(P),f.set(R,P)),P}function M(_){if(--_.usedTimes===0){let R=u.indexOf(_);u[R]=u[u.length-1],u.pop(),f.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function C(){o.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:T,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:u,dispose:C}}function $M(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function YM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Kg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Qg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,x,y,g,m){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:x,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:m},n[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=x,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function c(d,h,x,y,g,m,v){v.reversedDepth===!0&&(g=-g);let T=o(d,h,x,y,g,m);x.transmission>0?i.push(T):x.transparent===!0?s.push(T):t.push(T)}function u(d,h,x,y,g,m){let v=o(d,h,x,y,g,m);x.transmission>0?i.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function f(d,h){t.length>1&&t.sort(d||YM),i.length>1&&i.sort(h||Kg),s.length>1&&s.sort(h||Kg)}function p(){for(let d=e,h=n.length;d<h;d++){let x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:u,finish:p,sort:f}}function jM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Qg,n.set(i,[a])):s>=r.length?(a=new Qg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ZM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new et};break;case"SpotLight":t={position:new N,direction:new N,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function JM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var KM=0;function QM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function eS(n){let e=new ZM,t=JM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new N);let s=new N,r=new Ct,a=new Ct;function o(u){let f=0,p=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let h=0,x=0,y=0,g=0,m=0,v=0,T=0,b=0,M=0,E=0,C=0,_=0,R=0,P=0;u.sort(QM);for(let O=0,G=u.length;O<G;O++){let D=u[O],U=D.color,q=D.intensity,V=D.distance,Q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ir?Q=D.shadow.map.texture:Q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=U.r*q,p+=U.g*q,d+=U.b*q;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],q);P++}else if(D.isSunLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,te=t.get(D);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[x]=te,i.sunShadowMap[x]=Q;let Oe=ee.getViewportCount();for(let Ne=0;Ne<Oe;Ne++)i.sunShadowMatrix[y+Ne]=ee.getMatrix(Ne),i.sunShadowCascade[y+Ne]=ee._cascadeData[Ne];y+=Oe,x++}i.sun[h]=Y,h++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,te=t.get(D);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,i.directionalShadow[g]=te,i.directionalShadowMap[g]=Q,i.directionalShadowMatrix[g]=D.shadow.matrix,M++}i.directional[g]=Y,g++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(U).multiplyScalar(q),Y.distance=V,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[v]=Y;let ee=D.shadow;if(D.map&&(i.spotLightMap[_]=D.map,_++,ee.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[v]=ee.matrix,D.castShadow){let te=t.get(D);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,i.spotShadow[v]=te,i.spotShadowMap[v]=Q,C++}v++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(U).multiplyScalar(q),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[T]=Y,T++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let ee=D.shadow,te=t.get(D);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,te.shadowCameraNear=ee.camera.near,te.shadowCameraFar=ee.camera.far,i.pointShadow[m]=te,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=D.shadow.matrix,E++}i.point[m]=Y,m++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(q),Y.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[b]=Y,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=d;let L=i.hash;(L.sunLength!==h||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==T||L.hemiLength!==b||L.numSunShadows!==x||L.numDirectionalShadows!==M||L.numPointShadows!==E||L.numSpotShadows!==C||L.numSpotMaps!==_||L.numLightProbes!==P)&&(i.sun.length=h,i.directional.length=g,i.spot.length=v,i.rectArea.length=T,i.point.length=m,i.hemi.length=b,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=C,i.spotShadowMap.length=C,i.spotLightMatrix.length=C+_-R,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=P,L.sunLength=h,L.directionalLength=g,L.pointLength=m,L.spotLength=v,L.rectAreaLength=T,L.hemiLength=b,L.numSunShadows=x,L.numDirectionalShadows=M,L.numPointShadows=E,L.numSpotShadows=C,L.numSpotMaps=_,L.numLightProbes=P,i.version=KM++)}function c(u,f){let p=0,d=0,h=0,x=0,y=0,g=0,m=f.matrixWorldInverse;for(let v=0,T=u.length;v<T;v++){let b=u[v];if(b.isSunLight){let M=i.sun[p];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),p++}else if(b.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(b.isSpotLight){let M=i.spot[x];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),x++}else if(b.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let M=i.point[h];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function e1(n){let e=new eS(n),t=[],i=[],s=[];function r(d){p.camera=d,t.length=0,i.length=0,s.length=0}function a(d){t.push(d)}function o(d){i.push(d)}function c(d){s.push(d)}function u(){e.setup(t)}function f(d){e.setupView(t,d)}let p={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:u,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function tS(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new e1(n),e.set(s,[o])):r>=a.length?(o=new e1(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var nS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sS=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],rS=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],t1=new Ct,Rl=new N,up=new N;function aS(n,e,t){let i=new La,s=new de,r=new de,a=new nn,o=new Tu,c=new Au,u={},f=t.maxTextureSize,p={[Qs]:ni,[ni]:Qs,[li]:li},d=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:nS,fragmentShader:iS}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let x=new qt;x.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pn(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let m=this.type;this.render=function(E,C,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===$0&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);let R=n.getRenderTarget(),P=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),O=n.state;O.setBlending(hs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let G=m!==this.type;G&&C.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=E.length;D<U;D++){let q=E[D],V=q.shadow;if(V===void 0){Je("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();s.multiply(Q),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||G===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===za){if(q.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Wn(s.x,s.y,{format:ir,type:Wi,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new Ys(s.x,s.y,Ci),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=os,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=In,V.map.depthTexture.magFilter=In}else q.isPointLight?(V.map=new zh(s.x),V.map.depthTexture=new xu(s.x,Vi)):(V.map=new Wn(s.x,s.y),V.map.depthTexture=new Ys(s.x,s.y,Vi)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=os,this.type===Or?(V.map.depthTexture.compareFunction=Y?Nh:Lh,V.map.depthTexture.minFilter=Sn,V.map.depthTexture.magFilter=Sn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=In,V.map.depthTexture.magFilter=In);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let ee=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,_);for(let te=0;te<ee;te++){let Oe=V.getCamera(te);if(q.isPointLight){let Ne=V.camera,yt=V.matrix,bt=q.distance||Ne.far;bt!==Ne.far&&(Ne.far=bt,Ne.updateProjectionMatrix()),Rl.setFromMatrixPosition(q.matrixWorld),Ne.position.copy(Rl),up.copy(Ne.position),up.add(sS[te]),Ne.up.copy(rS[te]),Ne.lookAt(up),Ne.updateMatrixWorld(),yt.makeTranslation(-Rl.x,-Rl.y,-Rl.z),t1.multiplyMatrices(Ne.projectionMatrix,Ne.matrixWorldInverse),V._frustum.setFromProjectionMatrix(t1,Ne.coordinateSystem,Ne.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,te),n.clear();else{te===0&&(n.setRenderTarget(V.map),n.clear());let Ne=V.getViewport(te);a.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),O.viewport(a)}i=V.getFrustum(te),b(C,_,Oe,q,this.type)}V.isPointLightShadow!==!0&&this.type===za&&v(V,_),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(R,P,L)};function v(E,C){let _=e.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null?E.mapPass=new Wn(s.x,s.y,{format:ir,type:Wi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,_,d,y,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,_,h,y,null)}function T(E,C,_,R){let P=null,L=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)P=L;else if(P=_.isPointLight===!0?c:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let O=P.uuid,G=C.uuid,D=u[O];D===void 0&&(D={},u[O]=D);let U=D[G];U===void 0&&(U=P.clone(),D[G]=U,C.addEventListener("dispose",M)),P=U}if(P.visible=C.visible,P.wireframe=C.wireframe,R===za?P.side=C.shadowSide!==null?C.shadowSide:C.side:P.side=C.shadowSide!==null?C.shadowSide:p[C.side],P.alphaMap=C.alphaMap,P.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,P.map=C.map,P.clipShadows=C.clipShadows,P.clippingPlanes=C.clippingPlanes,P.clipIntersection=C.clipIntersection,P.displacementMap=C.displacementMap,P.displacementScale=C.displacementScale,P.displacementBias=C.displacementBias,P.wireframeLinewidth=C.wireframeLinewidth,P.linewidth=C.linewidth,_.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=n.properties.get(P);O.light=_}return P}function b(E,C,_,R,P){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===za)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);let G=e.update(E),D=E.material;if(Array.isArray(D)){let U=G.groups;for(let q=0,V=U.length;q<V;q++){let Q=U[q],Y=D[Q.materialIndex];if(Y&&Y.visible){let ee=T(E,Y,R,P);E.onBeforeShadow(n,E,C,_,G,ee,Q),n.renderBufferDirect(_,null,G,ee,E,Q),E.onAfterShadow(n,E,C,_,G,ee,Q)}}}else if(D.visible){let U=T(E,D,R,P);E.onBeforeShadow(n,E,C,_,G,U,null),n.renderBufferDirect(_,null,G,U,E,null),E.onAfterShadow(n,E,C,_,G,U,null)}}let O=E.children;for(let G=0,D=O.length;G<D;G++)b(O[G],C,_,R,P)}function M(E){E.target.removeEventListener("dispose",M);for(let _ in u){let R=u[_],P=E.target.uuid;P in R&&(R[P].dispose(),delete R[P])}}}function oS(n,e){function t(){let z=!1,Se=new nn,ie=null,Ee=new nn(0,0,0,0);return{setMask:function(Pe){ie!==Pe&&!z&&(n.colorMask(Pe,Pe,Pe,Pe),ie=Pe)},setLocked:function(Pe){z=Pe},setClear:function(Pe,ae,$e,He,Wt){Wt===!0&&(Pe*=He,ae*=He,$e*=He),Se.set(Pe,ae,$e,He),Ee.equals(Se)===!1&&(n.clearColor(Pe,ae,$e,He),Ee.copy(Se))},reset:function(){z=!1,ie=null,Ee.set(-1,0,0,0)}}}function i(){let z=!1,Se=!1,ie=null,Ee=null,Pe=null;return{setReversed:function(ae){if(Se!==ae){let $e=e.get("EXT_clip_control");ae?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),Se=ae;let He=Pe;Pe=null,this.setClear(He)}},getReversed:function(){return Se},setTest:function(ae){ae?se(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(ae){ie!==ae&&!z&&(n.depthMask(ae),ie=ae)},setFunc:function(ae){if(Se&&(ae=Tg[ae]),Ee!==ae){switch(ae){case tu:n.depthFunc(n.NEVER);break;case nu:n.depthFunc(n.ALWAYS);break;case iu:n.depthFunc(n.LESS);break;case Ea:n.depthFunc(n.LEQUAL);break;case su:n.depthFunc(n.EQUAL);break;case ru:n.depthFunc(n.GEQUAL);break;case au:n.depthFunc(n.GREATER);break;case ou:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=ae}},setLocked:function(ae){z=ae},setClear:function(ae){Pe!==ae&&(Pe=ae,Se&&(ae=1-ae),n.clearDepth(ae))},reset:function(){z=!1,ie=null,Ee=null,Pe=null,Se=!1}}}function s(){let z=!1,Se=null,ie=null,Ee=null,Pe=null,ae=null,$e=null,He=null,Wt=null;return{setTest:function(Ot){z||(Ot?se(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(Ot){Se!==Ot&&!z&&(n.stencilMask(Ot),Se=Ot)},setFunc:function(Ot,Ni,Qi){(ie!==Ot||Ee!==Ni||Pe!==Qi)&&(n.stencilFunc(Ot,Ni,Qi),ie=Ot,Ee=Ni,Pe=Qi)},setOp:function(Ot,Ni,Qi){(ae!==Ot||$e!==Ni||He!==Qi)&&(n.stencilOp(Ot,Ni,Qi),ae=Ot,$e=Ni,He=Qi)},setLocked:function(Ot){z=Ot},setClear:function(Ot){Wt!==Ot&&(n.clearStencil(Ot),Wt=Ot)},reset:function(){z=!1,Se=null,ie=null,Ee=null,Pe=null,ae=null,$e=null,He=null,Wt=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,u=new WeakMap,f={},p={},d={},h=new WeakMap,x=[],y=null,g=!1,m=null,v=null,T=null,b=null,M=null,E=null,C=null,_=new et(0,0,0),R=0,P=!1,L=null,O=null,G=null,D=null,U=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=Q>=2);let ee=null,te={},Oe=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),yt=new nn().fromArray(Oe),bt=new nn().fromArray(Ne);function dt(z,Se,ie,Ee){let Pe=new Uint8Array(4),ae=n.createTexture();n.bindTexture(z,ae),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<ie;$e++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(Se,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(Se+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return ae}let Z={};Z[n.TEXTURE_2D]=dt(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(Ea),pe(!1),be(Cd),se(n.CULL_FACE),oe(hs);function se(z){f[z]!==!0&&(n.enable(z),f[z]=!0)}function ye(z){f[z]!==!1&&(n.disable(z),f[z]=!1)}function Ie(z,Se){return d[z]!==Se?(n.bindFramebuffer(z,Se),d[z]=Se,z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Se),z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Se),!0):!1}function ge(z,Se){let ie=x,Ee=!1;if(z){ie=h.get(Se),ie===void 0&&(ie=[],h.set(Se,ie));let Pe=z.textures;if(ie.length!==Pe.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,$e=Pe.length;ae<$e;ae++)ie[ae]=n.COLOR_ATTACHMENT0+ae;ie.length=Pe.length,Ee=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(ie)}function We(z){return y!==z?(n.useProgram(z),y=z,!0):!1}let mt={[zr]:n.FUNC_ADD,[Y0]:n.FUNC_SUBTRACT,[j0]:n.FUNC_REVERSE_SUBTRACT};mt[Z0]=n.MIN,mt[J0]=n.MAX;let ne={[K0]:n.ZERO,[Vu]:n.ONE,[Q0]:n.SRC_COLOR,[Ld]:n.SRC_ALPHA,[rg]:n.SRC_ALPHA_SATURATE,[ig]:n.DST_COLOR,[tg]:n.DST_ALPHA,[eg]:n.ONE_MINUS_SRC_COLOR,[xl]:n.ONE_MINUS_SRC_ALPHA,[sg]:n.ONE_MINUS_DST_COLOR,[ng]:n.ONE_MINUS_DST_ALPHA,[ag]:n.CONSTANT_COLOR,[og]:n.ONE_MINUS_CONSTANT_COLOR,[lg]:n.CONSTANT_ALPHA,[cg]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(z,Se,ie,Ee,Pe,ae,$e,He,Wt,Ot){if(z===hs){g===!0&&(ye(n.BLEND),g=!1);return}if(g===!1&&(se(n.BLEND),g=!0),z!==Hu){if(z!==m||Ot!==P){if((v!==zr||M!==zr)&&(n.blendEquation(n.FUNC_ADD),v=zr,M=zr),Ot)switch(z){case Ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case er:n.blendFunc(n.ONE,n.ONE);break;case Id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:st("WebGLState: Invalid blending: ",z);break}else switch(z){case Ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Id:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pd:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",z);break}T=null,b=null,E=null,C=null,_.set(0,0,0),R=0,m=z,P=Ot}return}Pe=Pe||Se,ae=ae||ie,$e=$e||Ee,(Se!==v||Pe!==M)&&(n.blendEquationSeparate(mt[Se],mt[Pe]),v=Se,M=Pe),(ie!==T||Ee!==b||ae!==E||$e!==C)&&(n.blendFuncSeparate(ne[ie],ne[Ee],ne[ae],ne[$e]),T=ie,b=Ee,E=ae,C=$e),(He.equals(_)===!1||Wt!==R)&&(n.blendColor(He.r,He.g,He.b,Wt),_.copy(He),R=Wt),m=z,P=!1}function ue(z,Se){z.side===li?ye(n.CULL_FACE):se(n.CULL_FACE);let ie=z.side===ni;Se&&(ie=!ie),pe(ie),z.blending===Ba&&z.transparent===!1?oe(hs):oe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ee=z.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),je(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(z){L!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),L=z)}function be(z){z!==X0?(se(n.CULL_FACE),z!==O&&(z===Cd?n.cullFace(n.BACK):z===q0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),O=z}function tt(z){z!==G&&(V&&n.lineWidth(z),G=z)}function je(z,Se,ie){z?(se(n.POLYGON_OFFSET_FILL),(D!==Se||U!==ie)&&(D=Se,U=ie,a.getReversed()&&(Se=-Se),n.polygonOffset(Se,ie))):ye(n.POLYGON_OFFSET_FILL)}function rt(z){z?se(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function ut(z){z===void 0&&(z=n.TEXTURE0+q-1),ee!==z&&(n.activeTexture(z),ee=z)}function k(z,Se,ie){ie===void 0&&(ee===null?ie=n.TEXTURE0+q-1:ie=ee);let Ee=te[ie];Ee===void 0&&(Ee={type:void 0,texture:void 0},te[ie]=Ee),(Ee.type!==z||Ee.texture!==Se)&&(ee!==ie&&(n.activeTexture(ie),ee=ie),n.bindTexture(z,Se||Z[z]),Ee.type=z,Ee.texture=Se)}function Ft(){let z=te[ee];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function _t(){try{n.compressedTexImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function S(){try{n.texSubImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function H(){try{n.texSubImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function J(){try{n.compressedTexSubImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function me(){try{n.texStorage2D(...arguments)}catch(z){st("WebGLState:",z)}}function xe(){try{n.texStorage3D(...arguments)}catch(z){st("WebGLState:",z)}}function K(){try{n.texImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function re(){try{n.texImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function _e(z){return p[z]!==void 0?p[z]:n.getParameter(z)}function Xe(z,Se){p[z]!==Se&&(n.pixelStorei(z,Se),p[z]=Se)}function we(z){yt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),yt.copy(z))}function Me(z){bt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),bt.copy(z))}function qe(z,Se){let ie=u.get(Se);ie===void 0&&(ie=new WeakMap,u.set(Se,ie));let Ee=ie.get(z);Ee===void 0&&(Ee=n.getUniformBlockIndex(Se,z.name),ie.set(z,Ee))}function nt(z,Se){let Ee=u.get(Se).get(z);c.get(Se)!==Ee&&(n.uniformBlockBinding(Se,Ee,z.__bindingPointIndex),c.set(Se,Ee))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},p={},ee=null,te={},d={},h=new WeakMap,x=[],y=null,g=!1,m=null,v=null,T=null,b=null,M=null,E=null,C=null,_=new et(0,0,0),R=0,P=!1,L=null,O=null,G=null,D=null,U=null,yt.set(0,0,n.canvas.width,n.canvas.height),bt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:ye,bindFramebuffer:Ie,drawBuffers:ge,useProgram:We,setBlending:oe,setMaterial:ue,setFlipSided:pe,setCullFace:be,setLineWidth:tt,setPolygonOffset:je,setScissorTest:rt,activeTexture:ut,bindTexture:k,unbindTexture:Ft,compressedTexImage2D:_t,compressedTexImage3D:I,texImage2D:K,texImage3D:re,pixelStorei:Xe,getParameter:_e,updateUBOMapping:qe,uniformBlockBinding:nt,texStorage2D:me,texStorage3D:xe,texSubImage2D:S,texSubImage3D:H,compressedTexSubImage2D:$,compressedTexSubImage3D:J,scissor:we,viewport:Me,reset:pt}}function lS(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new de,f=new WeakMap,p=new Set,d,h=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,S){return x?new OffscreenCanvas(I,S):jo("canvas")}function g(I,S,H){let $=1,J=_t(I);if((J.width>H||J.height>H)&&($=H/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let me=Math.floor($*J.width),xe=Math.floor($*J.height);d===void 0&&(d=y(me,xe));let K=S?y(me,xe):d;return K.width=me,K.height=xe,K.getContext("2d").drawImage(I,0,0,me,xe),Je("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+me+"x"+xe+")."),K}else return"data"in I&&Je("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),I;return I}function m(I){return I.generateMipmaps}function v(I){n.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,S,H,$,J,me=!1){if(I!==null){if(n[I]!==void 0)return n[I];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let xe;$&&(xe=e.get("EXT_texture_norm16"),xe||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===n.RED&&(H===n.FLOAT&&(K=n.R32F),H===n.HALF_FLOAT&&(K=n.R16F),H===n.UNSIGNED_BYTE&&(K=n.R8),H===n.UNSIGNED_SHORT&&xe&&(K=xe.R16_EXT),H===n.SHORT&&xe&&(K=xe.R16_SNORM_EXT)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.R8UI),H===n.UNSIGNED_SHORT&&(K=n.R16UI),H===n.UNSIGNED_INT&&(K=n.R32UI),H===n.BYTE&&(K=n.R8I),H===n.SHORT&&(K=n.R16I),H===n.INT&&(K=n.R32I)),S===n.RG&&(H===n.FLOAT&&(K=n.RG32F),H===n.HALF_FLOAT&&(K=n.RG16F),H===n.UNSIGNED_BYTE&&(K=n.RG8),H===n.UNSIGNED_SHORT&&xe&&(K=xe.RG16_EXT),H===n.SHORT&&xe&&(K=xe.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RG8UI),H===n.UNSIGNED_SHORT&&(K=n.RG16UI),H===n.UNSIGNED_INT&&(K=n.RG32UI),H===n.BYTE&&(K=n.RG8I),H===n.SHORT&&(K=n.RG16I),H===n.INT&&(K=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGB8UI),H===n.UNSIGNED_SHORT&&(K=n.RGB16UI),H===n.UNSIGNED_INT&&(K=n.RGB32UI),H===n.BYTE&&(K=n.RGB8I),H===n.SHORT&&(K=n.RGB16I),H===n.INT&&(K=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),H===n.UNSIGNED_INT&&(K=n.RGBA32UI),H===n.BYTE&&(K=n.RGBA8I),H===n.SHORT&&(K=n.RGBA16I),H===n.INT&&(K=n.RGBA32I)),S===n.RGB&&(H===n.UNSIGNED_SHORT&&xe&&(K=xe.RGB16_EXT),H===n.SHORT&&xe&&(K=xe.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),S===n.RGBA){let re=me?Yo:Tt.getTransfer(J);H===n.FLOAT&&(K=n.RGBA32F),H===n.HALF_FLOAT&&(K=n.RGBA16F),H===n.UNSIGNED_BYTE&&(K=re===Bt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&xe&&(K=xe.RGBA16_EXT),H===n.SHORT&&xe&&(K=xe.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function M(I,S){let H;return I?S===null||S===Vi||S===Ha?H=n.DEPTH24_STENCIL8:S===Ci?H=n.DEPTH32F_STENCIL8:S===Ga&&(H=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Vi||S===Ha?H=n.DEPTH_COMPONENT24:S===Ci?H=n.DEPTH_COMPONENT32F:S===Ga&&(H=n.DEPTH_COMPONENT16),H}function E(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==In&&I.minFilter!==Sn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function C(I){let S=I.target;S.removeEventListener("dispose",C),R(S),S.isVideoTexture&&f.delete(S),S.isHTMLTexture&&p.delete(S)}function _(I){let S=I.target;S.removeEventListener("dispose",_),L(S)}function R(I){let S=i.get(I);if(S.__webglInit===void 0)return;let H=I.source,$=h.get(H);if($){let J=$[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&P(I),Object.keys($).length===0&&h.delete(H)}i.remove(I)}function P(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let H=I.source,$=h.get(H);delete $[S.__cacheKey],a.memory.textures--}function L(I){let S=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let J=0;J<S.__webglFramebuffer[$].length;J++)n.deleteFramebuffer(S.__webglFramebuffer[$][J]);else n.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)n.deleteFramebuffer(S.__webglFramebuffer[$]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=I.textures;for(let $=0,J=H.length;$<J;$++){let me=i.get(H[$]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(H[$])}i.remove(I)}let O=0;function G(){O=0}function D(){return O}function U(I){O=I}function q(){let I=O;return I>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,I}function V(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function Q(I,S){let H=i.get(I);if(I.isVideoTexture&&k(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let $=I.image;if($===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(H,I,S);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function Y(I,S){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){ye(H,I,S);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function ee(I,S){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){ye(H,I,S);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function te(I,S){let H=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&H.__version!==I.version){Ie(H,I,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}let Oe={[qs]:n.REPEAT,[rs]:n.CLAMP_TO_EDGE,[lu]:n.MIRRORED_REPEAT},Ne={[In]:n.NEAREST,[fg]:n.NEAREST_MIPMAP_NEAREST,[yl]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[$u]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},yt={[gg]:n.NEVER,[_g]:n.ALWAYS,[xg]:n.LESS,[Lh]:n.LEQUAL,[bg]:n.EQUAL,[Nh]:n.GEQUAL,[vg]:n.GREATER,[yg]:n.NOTEQUAL};function bt(I,S){if(S.type===Ci&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Sn||S.magFilter===$u||S.magFilter===yl||S.magFilter===fs||S.minFilter===Sn||S.minFilter===$u||S.minFilter===yl||S.minFilter===fs)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Oe[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Oe[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Oe[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Ne[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Ne[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,yt[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===In||S.minFilter!==yl&&S.minFilter!==fs||S.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function dt(I,S){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",C));let $=S.source,J=h.get($);J===void 0&&(J={},h.set($,J));let me=V(S);if(me!==I.__cacheKey){J[me]===void 0&&(J[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),J[me].usedTimes++;let xe=J[I.__cacheKey];xe!==void 0&&(J[I.__cacheKey].usedTimes--,xe.usedTimes===0&&P(S)),I.__cacheKey=me,I.__webglTexture=J[me].texture}return H}function Z(I,S,H){return Math.floor(Math.floor(I/H)/S)}function se(I,S,H,$){let me=I.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,$,S.data);else{me.sort((Xe,we)=>Xe.start-we.start);let xe=0;for(let Xe=1;Xe<me.length;Xe++){let we=me[xe],Me=me[Xe],qe=we.start+we.count,nt=Z(Me.start,S.width,4),pt=Z(we.start,S.width,4);Me.start<=qe+1&&nt===pt&&Z(Me.start+Me.count-1,S.width,4)===nt?we.count=Math.max(we.count,Me.start+Me.count-we.start):(++xe,me[xe]=Me)}me.length=xe+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Xe=0,we=me.length;Xe<we;Xe++){let Me=me[Xe],qe=Math.floor(Me.start/4),nt=Math.ceil(Me.count/4),pt=qe%S.width,z=Math.floor(qe/S.width),Se=nt,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),t.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,pt,z,Se,ie,H,$,S.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function ye(I,S,H){let $=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=n.TEXTURE_3D);let J=dt(I,S),me=S.source;t.bindTexture($,I.__webglTexture,n.TEXTURE0+H);let xe=i.get(me);if(me.version!==xe.__version||J===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ie=Tt.getPrimaries(Tt.workingColorSpace),Ee=S.colorSpace===Ns?null:Tt.getPrimaries(S.colorSpace),Pe=S.colorSpace===Ns||ie===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let re=g(S.image,!1,s.maxTextureSize);re=Ft(S,re);let _e=r.convert(S.format,S.colorSpace),Xe=r.convert(S.type),we=b(S.internalFormat,_e,Xe,S.normalized,S.colorSpace,S.isVideoTexture);bt($,S);let Me,qe=S.mipmaps,nt=S.isVideoTexture!==!0,pt=xe.__version===void 0||J===!0,z=me.dataReady,Se=E(S,re);if(S.isDepthTexture)we=M(S.format===nr,S.type),pt&&(nt?t.texStorage2D(n.TEXTURE_2D,1,we,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,we,re.width,re.height,0,_e,Xe,null));else if(S.isDataTexture)if(qe.length>0){nt&&pt&&t.texStorage2D(n.TEXTURE_2D,Se,we,qe[0].width,qe[0].height);for(let ie=0,Ee=qe.length;ie<Ee;ie++)Me=qe[ie],nt?z&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Me.width,Me.height,_e,Xe,Me.data):t.texImage2D(n.TEXTURE_2D,ie,we,Me.width,Me.height,0,_e,Xe,Me.data);S.generateMipmaps=!1}else nt?(pt&&t.texStorage2D(n.TEXTURE_2D,Se,we,re.width,re.height),z&&se(S,re,_e,Xe)):t.texImage2D(n.TEXTURE_2D,0,we,re.width,re.height,0,_e,Xe,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){nt&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,we,qe[0].width,qe[0].height,re.depth);for(let ie=0,Ee=qe.length;ie<Ee;ie++)if(Me=qe[ie],S.format!==Ii)if(_e!==null)if(nt){if(z)if(S.layerUpdates.size>0){let Pe=Qd(Me.width,Me.height,S.format,S.type);for(let ae of S.layerUpdates){let $e=Me.data.subarray(ae*Pe/Me.data.BYTES_PER_ELEMENT,(ae+1)*Pe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,ae,Me.width,Me.height,1,_e,$e)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Me.width,Me.height,re.depth,_e,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,we,Me.width,Me.height,re.depth,0,Me.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Me.width,Me.height,re.depth,_e,Xe,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,we,Me.width,Me.height,re.depth,0,_e,Xe,Me.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{nt&&pt&&t.texStorage2D(n.TEXTURE_2D,Se,we,qe[0].width,qe[0].height);for(let ie=0,Ee=qe.length;ie<Ee;ie++)Me=qe[ie],S.format!==Ii?_e!==null?nt?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Me.width,Me.height,_e,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,we,Me.width,Me.height,0,Me.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?z&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Me.width,Me.height,_e,Xe,Me.data):t.texImage2D(n.TEXTURE_2D,ie,we,Me.width,Me.height,0,_e,Xe,Me.data)}else if(S.isDataArrayTexture)if(nt){if(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,we,re.width,re.height,re.depth),z)if(S.layerUpdates.size>0){let ie=Qd(re.width,re.height,S.format,S.type);for(let Ee of S.layerUpdates){let Pe=re.data.subarray(Ee*ie/re.data.BYTES_PER_ELEMENT,(Ee+1)*ie/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ee,re.width,re.height,1,_e,Xe,Pe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,_e,Xe,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,we,re.width,re.height,re.depth,0,_e,Xe,re.data);else if(S.isData3DTexture)nt?(pt&&t.texStorage3D(n.TEXTURE_3D,Se,we,re.width,re.height,re.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,_e,Xe,re.data)):t.texImage3D(n.TEXTURE_3D,0,we,re.width,re.height,re.depth,0,_e,Xe,re.data);else if(S.isFramebufferTexture){if(pt)if(nt)t.texStorage2D(n.TEXTURE_2D,Se,we,re.width,re.height);else{let ie=re.width,Ee=re.height;for(let Pe=0;Pe<Se;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,we,ie,Ee,0,_e,Xe,null),ie>>=1,Ee>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let ie=n.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),re.parentNode!==ie){ie.appendChild(re),p.add(S),ie.onpaint=Ee=>{let Pe=Ee.changedElements;for(let ae of p)Pe.includes(ae.image)&&(ae.needsUpdate=!0)},ie.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,re);else{let Pe=n.RGBA,ae=n.RGBA,$e=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Pe,ae,$e,re)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(qe.length>0){if(nt&&pt){let ie=_t(qe[0]);t.texStorage2D(n.TEXTURE_2D,Se,we,ie.width,ie.height)}for(let ie=0,Ee=qe.length;ie<Ee;ie++)Me=qe[ie],nt?z&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,_e,Xe,Me):t.texImage2D(n.TEXTURE_2D,ie,we,_e,Xe,Me);S.generateMipmaps=!1}else if(nt){if(pt){let ie=_t(re);t.texStorage2D(n.TEXTURE_2D,Se,we,ie.width,ie.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Xe,re)}else t.texImage2D(n.TEXTURE_2D,0,we,_e,Xe,re);m(S)&&v($),xe.__version=me.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Ie(I,S,H){if(S.image.length!==6)return;let $=dt(I,S),J=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let me=i.get(J);if(J.version!==me.__version||$===!0){t.activeTexture(n.TEXTURE0+H);let xe=Tt.getPrimaries(Tt.workingColorSpace),K=S.colorSpace===Ns?null:Tt.getPrimaries(S.colorSpace),re=S.colorSpace===Ns||xe===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let _e=S.isCompressedTexture||S.image[0].isCompressedTexture,Xe=S.image[0]&&S.image[0].isDataTexture,we=[];for(let ae=0;ae<6;ae++)!_e&&!Xe?we[ae]=g(S.image[ae],!0,s.maxCubemapSize):we[ae]=Xe?S.image[ae].image:S.image[ae],we[ae]=Ft(S,we[ae]);let Me=we[0],qe=r.convert(S.format,S.colorSpace),nt=r.convert(S.type),pt=b(S.internalFormat,qe,nt,S.normalized,S.colorSpace),z=S.isVideoTexture!==!0,Se=me.__version===void 0||$===!0,ie=J.dataReady,Ee=E(S,Me);bt(n.TEXTURE_CUBE_MAP,S);let Pe;if(_e){z&&Se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,pt,Me.width,Me.height);for(let ae=0;ae<6;ae++){Pe=we[ae].mipmaps;for(let $e=0;$e<Pe.length;$e++){let He=Pe[$e];S.format!==Ii?qe!==null?z?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e,0,0,He.width,He.height,qe,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e,pt,He.width,He.height,0,He.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e,0,0,He.width,He.height,qe,nt,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e,pt,He.width,He.height,0,qe,nt,He.data)}}}else{if(Pe=S.mipmaps,z&&Se){Pe.length>0&&Ee++;let ae=_t(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,pt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Xe){z?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,we[ae].width,we[ae].height,qe,nt,we[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,pt,we[ae].width,we[ae].height,0,qe,nt,we[ae].data);for(let $e=0;$e<Pe.length;$e++){let Wt=Pe[$e].image[ae].image;z?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e+1,0,0,Wt.width,Wt.height,qe,nt,Wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e+1,pt,Wt.width,Wt.height,0,qe,nt,Wt.data)}}else{z?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,qe,nt,we[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,pt,qe,nt,we[ae]);for(let $e=0;$e<Pe.length;$e++){let He=Pe[$e];z?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e+1,0,0,qe,nt,He.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e+1,pt,qe,nt,He.image[ae])}}}m(S)&&v(n.TEXTURE_CUBE_MAP),me.__version=J.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ge(I,S,H,$,J,me){let xe=r.convert(H.format,H.colorSpace),K=r.convert(H.type),re=b(H.internalFormat,xe,K,H.normalized,H.colorSpace),_e=i.get(S),Xe=i.get(H);if(Xe.__renderTarget=S,!_e.__hasExternalTextures){let we=Math.max(1,S.width>>me),Me=Math.max(1,S.height>>me);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,me,re,we,Me,S.depth,0,xe,K,null):t.texImage2D(J,me,re,we,Me,0,xe,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ut(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,J,Xe.__webglTexture,0,rt(S)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,J,Xe.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(I,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let $=S.depthTexture,J=$&&$.isDepthTexture?$.type:null,me=M(S.stencilBuffer,J),xe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ut(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(S),me,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(S),me,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,me,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,I)}else{let $=S.textures;for(let J=0;J<$.length;J++){let me=$[J],xe=r.convert(me.format,me.colorSpace),K=r.convert(me.type),re=b(me.internalFormat,xe,K,me.normalized,me.colorSpace);ut(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(S),re,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(S),re,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,re,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mt(I,S,H){let $=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(S.depthTexture);if(J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$){if(J.__webglInit===void 0&&(J.__webglInit=!0,S.depthTexture.addEventListener("dispose",C)),J.__webglTexture===void 0){J.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),bt(n.TEXTURE_CUBE_MAP,S.depthTexture);let _e=r.convert(S.depthTexture.format),Xe=r.convert(S.depthTexture.type),we;S.depthTexture.format===os?we=n.DEPTH_COMPONENT24:S.depthTexture.format===nr&&(we=n.DEPTH24_STENCIL8);for(let Me=0;Me<6;Me++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,we,S.width,S.height,0,_e,Xe,null)}}else Q(S.depthTexture,0);let me=J.__webglTexture,xe=rt(S),K=$?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,re=S.depthTexture.format===nr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===os)ut(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,K,me,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,re,K,me,0);else if(S.depthTexture.format===nr)ut(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,K,me,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,re,K,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(I){let S=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let $=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=$}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let $=0;$<6;$++)mt(S.__webglFramebuffer[$],I,$);else{let $=I.texture.mipmaps;$&&$.length>0?mt(S.__webglFramebuffer[0],I,0):mt(S.__webglFramebuffer,I,0)}else if(H){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=n.createRenderbuffer(),We(S.__webglDepthbuffer[$],I,!1);else{let J=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=S.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,me)}}else{let $=I.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),We(S.__webglDepthbuffer,I,!1);else{let J=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,me)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(I,S,H){let $=i.get(I);S!==void 0&&ge($.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ne(I)}function ue(I){let S=I.texture,H=i.get(I),$=i.get(S);I.addEventListener("dispose",_);let J=I.textures,me=I.isWebGLCubeRenderTarget===!0,xe=J.length>1;if(xe||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=S.version,a.memory.textures++),me){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let re=0;re<S.mipmaps.length;re++)H.__webglFramebuffer[K][re]=n.createFramebuffer()}else H.__webglFramebuffer[K]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)H.__webglFramebuffer[K]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(xe)for(let K=0,re=J.length;K<re;K++){let _e=i.get(J[K]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&ut(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<J.length;K++){let re=J[K];H.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let _e=r.convert(re.format,re.colorSpace),Xe=r.convert(re.type),we=b(re.internalFormat,_e,Xe,re.normalized,re.colorSpace,I.isXRRenderTarget===!0),Me=rt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,we,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,H.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),We(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),bt(n.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps&&S.mipmaps.length>0)for(let re=0;re<S.mipmaps.length;re++)ge(H.__webglFramebuffer[K][re],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,re);else ge(H.__webglFramebuffer[K],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);m(S)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let K=0,re=J.length;K<re;K++){let _e=J[K],Xe=i.get(_e),we=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(we=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,Xe.__webglTexture),bt(we,_e),ge(H.__webglFramebuffer,I,_e,n.COLOR_ATTACHMENT0+K,we,0),m(_e)&&v(we)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,$.__webglTexture),bt(K,S),S.mipmaps&&S.mipmaps.length>0)for(let re=0;re<S.mipmaps.length;re++)ge(H.__webglFramebuffer[re],I,S,n.COLOR_ATTACHMENT0,K,re);else ge(H.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,K,0);m(S)&&v(K),t.unbindTexture()}I.depthBuffer&&ne(I)}function pe(I){let S=I.textures;for(let H=0,$=S.length;H<$;H++){let J=S[H];if(m(J)){let me=T(I),xe=i.get(J).__webglTexture;t.bindTexture(me,xe),v(me),t.unbindTexture()}}}let be=[],tt=[];function je(I){if(I.samples>0){if(ut(I)===!1){let S=I.textures,H=I.width,$=I.height,J=n.COLOR_BUFFER_BIT,me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(I),K=S.length>1;if(K)for(let _e=0;_e<S.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let re=I.texture.mipmaps;re&&re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let _e=0;_e<S.length;_e++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);let Xe=i.get(S[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Xe,0)}n.blitFramebuffer(0,0,H,$,0,0,H,$,J,n.NEAREST),c===!0&&(be.length=0,tt.length=0,be.push(n.COLOR_ATTACHMENT0+_e),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(be.push(me),tt.push(me),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,tt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let _e=0;_e<S.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);let Xe=i.get(S[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function rt(I){return Math.min(s.maxSamples,I.samples)}function ut(I){let S=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function k(I){let S=a.render.frame;f.get(I)!==S&&(f.set(I,S),I.update())}function Ft(I,S){let H=I.colorSpace,$=I.format,J=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==$o&&H!==Ns&&(Tt.getTransfer(H)===Bt?($!==Ii||J!==ci)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",H)),S}function _t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=q,this.resetTextureUnits=G,this.getTextureUnits=D,this.setTextureUnits=U,this.setTexture2D=Q,this.setTexture2DArray=Y,this.setTexture3D=ee,this.setTextureCube=te,this.rebindTextures=oe,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ut,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function cS(n,e){function t(i,s=Ns){let r,a=Tt.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===ju)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bd)return n.BYTE;if(i===Gd)return n.SHORT;if(i===Ga)return n.UNSIGNED_SHORT;if(i===Yu)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===Wi)return n.HALF_FLOAT;if(i===Wd)return n.ALPHA;if(i===Xd)return n.RGB;if(i===Ii)return n.RGBA;if(i===os)return n.DEPTH_COMPONENT;if(i===nr)return n.DEPTH_STENCIL;if(i===Ju)return n.RED;if(i===Ku)return n.RED_INTEGER;if(i===ir)return n.RG;if(i===Qu)return n.RG_INTEGER;if(i===eh)return n.RGBA_INTEGER;if(i===_l||i===Ml||i===Sl||i===El)if(a===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===El)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===th||i===nh||i===ih||i===sh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rh||i===ah||i===oh||i===lh||i===ch||i===wl||i===uh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rh||i===ah)return a===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===lh)return r.COMPRESSED_R11_EAC;if(i===ch)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wl)return r.COMPRESSED_RG11_EAC;if(i===uh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===bh||i===vh||i===yh||i===_h||i===Mh||i===Sh||i===Eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_h)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wh||i===Th||i===Ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===wh)return a===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Ch||i===Tl||i===Ih)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ha?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var uS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new sl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Xn({vertexShader:uS,fragmentShader:hS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pn(new oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vp=class extends ls{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,u=null,f=null,p=null,d=null,h=null,x=null,y=typeof XRWebGLBinding<"u",g=new bp,m={},v=t.getContextAttributes(),T=null,b=null,M=[],E=[],C=new de,_=null,R=null,P=new Dn;P.viewport=new nn;let L=new Dn;L.viewport=new nn;let O=[P,L],G=new Bu,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=M[Z];return se===void 0&&(se=new Ca,M[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=M[Z];return se===void 0&&(se=new Ca,M[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=M[Z];return se===void 0&&(se=new Ca,M[Z]=se),se.getHandSpace()};function q(Z){let se=E.indexOf(Z.inputSource);if(se===-1)return;let ye=M[se];ye!==void 0&&(ye.update(Z.inputSource,Z.frame,u||a),ye.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<M.length;Z++){let se=E[Z];se!==null&&(E[Z]=null,M[Z].disconnect(se))}D=null,U=null,g.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(T),h=null,d=null,p=null,s=null,b=null,dt.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(C.width,C.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(C),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ie=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=v.stencil?nr:os,Ie=v.stencil?Ha:Vi);let We={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Wn(d.textureWidth,d.textureHeight,{format:Ii,type:ci,depthTexture:new Ys(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new Wn(h.framebufferWidth,h.framebufferHeight,{format:Ii,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(o),dt.setContext(s),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(Z){for(let se=0;se<Z.removed.length;se++){let ye=Z.removed[se],Ie=E.indexOf(ye);Ie>=0&&(E[Ie]=null,M[Ie].disconnect(ye))}for(let se=0;se<Z.added.length;se++){let ye=Z.added[se],Ie=E.indexOf(ye);if(Ie===-1){for(let We=0;We<M.length;We++)if(We>=E.length){E.push(ye),Ie=We;break}else if(E[We]===null){E[We]=ye,Ie=We;break}if(Ie===-1)break}let ge=M[Ie];ge&&ge.connect(ye)}}let Y=new N,ee=new N;function te(Z,se,ye){Y.setFromMatrixPosition(se.matrixWorld),ee.setFromMatrixPosition(ye.matrixWorld);let Ie=Y.distanceTo(ee),ge=se.projectionMatrix.elements,We=ye.projectionMatrix.elements,mt=ge[14]/(ge[10]-1),ne=ge[14]/(ge[10]+1),oe=(ge[9]+1)/ge[5],ue=(ge[9]-1)/ge[5],pe=(ge[8]-1)/ge[0],be=(We[8]+1)/We[0],tt=mt*pe,je=mt*be,rt=Ie/(-pe+be),ut=rt*-pe;if(se.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ut),Z.translateZ(rt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ge[10]===-1)Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let k=mt+rt,Ft=ne+rt,_t=tt-ut,I=je+(Ie-ut),S=oe*ne/Ft*k,H=ue*ne/Ft*k;Z.projectionMatrix.makePerspective(_t,I,S,H,k,Ft),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Oe(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let se=Z.near,ye=Z.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),G.near=L.near=P.near=se,G.far=L.far=P.far=ye,(D!==G.near||U!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),D=G.near,U=G.far),G.layers.mask=Z.layers.mask|6,P.layers.mask=G.layers.mask&-5,L.layers.mask=G.layers.mask&-3;let Ie=Z.parent,ge=G.cameras;Oe(G,Ie);for(let We=0;We<ge.length;We++)Oe(ge[We],Ie);ge.length===2?te(G,P,L):G.projectionMatrix.copy(P.projectionMatrix),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),Ne(Z,G,Ie)};function Ne(Z,se,ye){ye===null?Z.matrix.copy(se.matrixWorld):(Z.matrix.copy(ye.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Aa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(Z){return m[Z]};let yt=null;function bt(Z,se){if(f=se.getViewerPose(u||a),x=se,f!==null){let ye=f.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let Ie=!1;ye.length!==G.cameras.length&&(G.cameras.length=0,Ie=!0);for(let ne=0;ne<ye.length;ne++){let oe=ye[ne],ue=null;if(h!==null)ue=h.getViewport(oe);else{let be=p.getViewSubImage(d,oe);ue=be.viewport,ne===0&&(e.setRenderTargetTextures(b,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(b))}let pe=O[ne];pe===void 0&&(pe=new Dn,pe.layers.enable(ne),pe.viewport=new nn,O[ne]=pe),pe.matrix.fromArray(oe.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(oe.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(ue.x,ue.y,ue.width,ue.height),ne===0&&(G.matrix.copy(pe.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Ie===!0&&G.cameras.push(pe)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=i.getBinding();let ne=p.getDepthInformation(ye[0]);ne&&ne.isValid&&ne.texture&&g.init(ne,s.renderState)}if(ge&&ge.includes("camera-access")&&y){e.state.unbindTexture(),p=i.getBinding();for(let ne=0;ne<ye.length;ne++){let oe=ye[ne].camera;if(oe){let ue=m[oe];ue||(ue=new sl,m[oe]=ue);let pe=p.getCameraImage(oe);ue.sourceTexture=pe}}}}for(let ye=0;ye<M.length;ye++){let Ie=E[ye],ge=M[ye];Ie!==null&&ge!==void 0&&ge.update(Ie,se,u||a)}yt&&yt(Z,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),x=null}let dt=new n1;dt.setAnimationLoop(bt),this.setAnimationLoop=function(Z){yt=Z},this.dispose=function(){}}},fS=new Ct,l1=new lt;l1.set(-1,0,0,0,1,0,0,0,1);function dS(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Zd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,T,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),p(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&h(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,v,T):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ni&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ni&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),T=v.envMap,b=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(fS.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(l1),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=T*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ni&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function pS(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){let E=M.program;i.uniformBlockBinding(b,E)}function u(b,M){let E=s[b.id];E===void 0&&(g(b),E=f(b),s[b.id]=E,b.addEventListener("dispose",v));let C=M.program;i.updateUBOMapping(b,C);let _=e.render.frame;r[b.id]!==_&&(d(b),r[b.id]=_)}function f(b){let M=p();b.__bindingPointIndex=M;let E=n.createBuffer(),C=b.__size,_=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,C,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,E),E}function p(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return st("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let M=s[b.id],E=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let _=0,R=E.length;_<R;_++){let P=E[_];if(Array.isArray(P))for(let L=0,O=P.length;L<O;L++)h(P[L],_,L,C);else h(P,_,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,M,E,C){if(y(b,M,E,C)===!0){let _=b.__offset,R=b.value;if(Array.isArray(R)){let P=0;for(let L=0;L<R.length;L++){let O=R[L],G=m(O);x(O,b.__data,P),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(P+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(R,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,b.__data)}}function x(b,M,E){typeof b=="number"||typeof b=="boolean"?M[0]=b:b.isMatrix3?(M[0]=b.elements[0],M[1]=b.elements[1],M[2]=b.elements[2],M[3]=0,M[4]=b.elements[3],M[5]=b.elements[4],M[6]=b.elements[5],M[7]=0,M[8]=b.elements[6],M[9]=b.elements[7],M[10]=b.elements[8],M[11]=0):ArrayBuffer.isView(b)?M.set(new b.constructor(b.buffer,b.byteOffset,M.length)):b.toArray(M,E)}function y(b,M,E,C){let _=b.value,R=M+"_"+E;if(C[R]===void 0)return typeof _=="number"||typeof _=="boolean"?C[R]=_:ArrayBuffer.isView(_)?C[R]=_.slice():C[R]=_.clone(),!0;{let P=C[R];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return C[R]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(P.equals(_)===!1)return P.copy(_),!0}}return!1}function g(b){let M=b.uniforms,E=0,C=16;for(let R=0,P=M.length;R<P;R++){let L=Array.isArray(M[R])?M[R]:[M[R]];for(let O=0,G=L.length;O<G;O++){let D=L[O],U=Array.isArray(D.value)?D.value:[D.value];for(let q=0,V=U.length;q<V;q++){let Q=U[q],Y=m(Q),ee=E%C,te=ee%Y.boundary,Oe=ee+te;E+=te,Oe!==0&&C-Oe<Y.storage&&(E+=C-Oe),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=E,E+=Y.storage}}}let _=E%C;return _>0&&(E+=C-_),b.__size=E,b.__cache={},this}function m(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",b),M}function v(b){let M=b.target;M.removeEventListener("dispose",v);let E=a.indexOf(M.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function T(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:u,dispose:T}}var mS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ds=null;function gS(){return ds===null&&(ds=new Ur(mS,16,16,ir,Wi),ds.name="DFG_LUT",ds.minFilter=Sn,ds.magFilter=Sn,ds.wrapS=rs,ds.wrapT=rs,ds.generateMipmaps=!1,ds.needsUpdate=!0),ds}var Bh=class{constructor(e={}){let{canvas:t=Sg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=ci}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let y=h,g=new Set([eh,Qu,Ku]),m=new Set([ci,Vi,Ga,Ha,ju,Zu]),v=new Uint32Array(4),T=new Int32Array(4),b=new N,M=null,E=null,C=[],_=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,O=null,G=null,D=null,U=null;this._outputColorSpace=cn;let q=0,V=0,Q=null,Y=-1,ee=null,te=new nn,Oe=new nn,Ne=null,yt=new et(0),bt=0,dt=t.width,Z=t.height,se=1,ye=null,Ie=null,ge=new nn(0,0,dt,Z),We=new nn(0,0,dt,Z),mt=!1,ne=new La,oe=!1,ue=!1,pe=new Ct,be=new N,tt=new nn,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function ut(){return Q===null?se:1}let k=i;function Ft(A,F){return t.getContext(A,F)}let _t,I,S,H,$,J,me,xe,K,re,_e,Xe,we,Me,qe,nt,pt,z,Se,ie,Ee,Pe,ae;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Wt,!1),t.addEventListener("webglcontextrestored",Ot,!1),t.addEventListener("webglcontextcreationerror",Ni,!1),k===null){let F="webgl2";if(k=Ft(F,A),k===null)throw Ft(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(A){throw t.removeEventListener("webglcontextlost",Wt,!1),t.removeEventListener("webglcontextrestored",Ot,!1),t.removeEventListener("webglcontextcreationerror",Ni,!1),st("WebGLRenderer: "+A.message),A}function $e(){_t=new S2(k),_t.init(),Ee=new cS(k,_t),I=new d2(k,_t,e,Ee),S=new oS(k,_t),I.reversedDepthBuffer&&d&&S.buffers.depth.setReversed(!0),G=k.createFramebuffer(),D=k.createFramebuffer(),U=k.createFramebuffer(),H=new T2(k),$=new $M,J=new lS(k,_t,S,$,I,Ee,H),me=new M2(P),xe=new Rv(k),Pe=new h2(k,xe),K=new E2(k,xe,H,Pe),re=new R2(k,K,xe,Pe,H),z=new A2(k,I,J),qe=new p2($),_e=new qM(P,me,_t,I,Pe,qe),Xe=new dS(P,$),we=new jM,Me=new tS(_t),pt=new u2(P,me,S,re,x,c),nt=new aS(P,re,I),ae=new pS(k,H,I,S),Se=new f2(k,_t,H),ie=new w2(k,_t,H),H.programs=_e.programs,P.capabilities=I,P.extensions=_t,P.properties=$,P.renderLists=we,P.shadowMap=nt,P.state=S,P.info=H}y!==ci&&(R=new I2(y,t.width,t.height,o,s,r));let He=new vp(P,k);this.xr=He,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=_t.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=_t.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(A){A!==void 0&&(se=A,this.setSize(dt,Z,!1))},this.getSize=function(A){return A.set(dt,Z)},this.setSize=function(A,F,j=!0){if(He.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=A,Z=F,t.width=Math.floor(A*se),t.height=Math.floor(F*se),j===!0&&(t.style.width=A+"px",t.style.height=F+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(dt*se,Z*se).floor()},this.setDrawingBufferSize=function(A,F,j){dt=A,Z=F,se=j,t.width=Math.floor(A*j),t.height=Math.floor(F*j),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(y===ci){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(te)},this.getViewport=function(A){return A.copy(ge)},this.setViewport=function(A,F,j,W){A.isVector4?ge.set(A.x,A.y,A.z,A.w):ge.set(A,F,j,W),S.viewport(te.copy(ge).multiplyScalar(se).round())},this.getScissor=function(A){return A.copy(We)},this.setScissor=function(A,F,j,W){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,F,j,W),S.scissor(Oe.copy(We).multiplyScalar(se).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(A){S.setScissorTest(mt=A)},this.setOpaqueSort=function(A){ye=A},this.setTransparentSort=function(A){Ie=A},this.getClearColor=function(A){return A.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,j=!0){let W=0;if(A){let X=!1;if(Q!==null){let Ce=Q.texture.format;X=g.has(Ce)}if(X){let Ce=Q.texture.type,Fe=m.has(Ce),Ae=pt.getClearColor(),ze=pt.getClearAlpha(),Ve=Ae.r,gt=Ae.g,Mt=Ae.b;Fe?(v[0]=Ve,v[1]=gt,v[2]=Mt,v[3]=ze,k.clearBufferuiv(k.COLOR,0,v)):(T[0]=Ve,T[1]=gt,T[2]=Mt,T[3]=ze,k.clearBufferiv(k.COLOR,0,T))}else W|=k.COLOR_BUFFER_BIT}F&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Wt,!1),t.removeEventListener("webglcontextrestored",Ot,!1),t.removeEventListener("webglcontextcreationerror",Ni,!1),pt.dispose(),we.dispose(),Me.dispose(),$.dispose(),me.dispose(),re.dispose(),Pe.dispose(),ae.dispose(),_e.dispose(),He.dispose(),He.removeEventListener("sessionstart",Dm),He.removeEventListener("sessionend",Um),Tr.stop()};function Wt(A){A.preventDefault(),$d("WebGLRenderer: Context Lost."),L=!0}function Ot(){$d("WebGLRenderer: Context Restored."),L=!1;let A=H.autoReset,F=nt.enabled,j=nt.autoUpdate,W=nt.needsUpdate,X=nt.type;$e(),H.autoReset=A,nt.enabled=F,nt.autoUpdate=j,nt.needsUpdate=W,nt.type=X}function Ni(A){st("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Qi(A){let F=A.target;F.removeEventListener("dispose",Qi),vx(F)}function vx(A){yx(A),$.remove(A)}function yx(A){let F=$.get(A).programs;F!==void 0&&(F.forEach(function(j){_e.releaseProgram(j)}),A.isShaderMaterial&&_e.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,j,W,X,Ce){F===null&&(F=je);let Fe=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ae=Sx(A,F,j,W,X);S.setMaterial(W,Fe);let ze=j.index,Ve=1;if(W.wireframe===!0){if(ze=K.getWireframeAttribute(j),ze===void 0)return;Ve=2}let gt=j.drawRange,Mt=j.attributes.position,Be=gt.start*Ve,zt=(gt.start+gt.count)*Ve;Ce!==null&&(Be=Math.max(Be,Ce.start*Ve),zt=Math.min(zt,(Ce.start+Ce.count)*Ve)),ze!==null?(Be=Math.max(Be,0),zt=Math.min(zt,ze.count)):Mt!=null&&(Be=Math.max(Be,0),zt=Math.min(zt,Mt.count));let mn=zt-Be;if(mn<0||mn===1/0)return;Pe.setup(X,W,Ae,j,ze);let Zt,Vt=Se;if(ze!==null&&(Zt=xe.get(ze),Vt=ie,Vt.setIndex(Zt)),X.isMesh)W.wireframe===!0?(S.setLineWidth(W.wireframeLinewidth*ut()),Vt.setMode(k.LINES)):Vt.setMode(k.TRIANGLES);else if(X.isLine){let zn=W.linewidth;zn===void 0&&(zn=1),S.setLineWidth(zn*ut()),X.isLineSegments?Vt.setMode(k.LINES):X.isLineLoop?Vt.setMode(k.LINE_LOOP):Vt.setMode(k.LINE_STRIP)}else X.isPoints?Vt.setMode(k.POINTS):X.isSprite&&Vt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))Vt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let zn=X._multiDrawStarts,Ue=X._multiDrawCounts,jn=X._multiDrawCount,Lt=ze?xe.get(ze).bytesPerElement:1,Mi=$.get(W).currentProgram.getUniforms();for(let es=0;es<jn;es++)Mi.setValue(k,"_gl_DrawID",es),Vt.render(zn[es]/Lt,Ue[es])}else if(X.isInstancedMesh)Vt.renderInstances(Be,mn,X.count);else if(j.isInstancedBufferGeometry){let zn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ue=Math.min(j.instanceCount,zn);Vt.renderInstances(Be,mn,Ue)}else Vt.render(Be,mn)};function Nm(A,F,j,W){O!==null&&A.isNodeMaterial&&O.setObject(W,A),oe===!0&&qe.setState(A,j,!1),A.transparent===!0&&A.side===li&&A.forceSinglePass===!1?(A.side=ni,A.needsUpdate=!0,lc(A,F,W),A.side=Qs,A.needsUpdate=!0,lc(A,F,W),A.side=li):lc(A,F,W)}this.compile=function(A,F,j=null){j===null&&(j=A),O!==null&&O.renderStart(A,F,j),E=Me.get(j),E.init(F),_.push(E),j.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),A!==j&&A.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),ue=this.localClippingEnabled,oe=qe.init(this.clippingPlanes,ue),oe===!0&&qe.setGlobalState(this.clippingPlanes,F),O!==null&&nt.render(E.state.shadowsArray,j,F);let W=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ce=X.material;if(Ce)if(Array.isArray(Ce))for(let Fe=0;Fe<Ce.length;Fe++){let Ae=Ce[Fe];Nm(Ae,j,F,X),W.add(Ae)}else Nm(Ce,j,F,X),W.add(Ce)}),E=_.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(A,F,j=null){let W=this.compile(A,F,j);return new Promise(X=>{function Ce(){if(W.forEach(function(Fe){let ze=$.get(Fe).currentProgram;(ze===void 0||ze.isReady())&&W.delete(Fe)}),W.size===0){X(A);return}setTimeout(Ce,10)}_t.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Af=null;function _x(A){Af&&Af(A)}function Dm(){Tr.stop()}function Um(){Tr.start()}let Tr=new n1;Tr.setAnimationLoop(_x),typeof self<"u"&&Tr.setContext(self),this.setAnimationLoop=function(A){Af=A,He.setAnimationLoop(A),A===null?Tr.stop():Tr.start()},He.addEventListener("sessionstart",Dm),He.addEventListener("sessionend",Um),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(A,F);let j=He.enabled===!0&&He.isPresenting===!0,W=R!==null&&(Q===null||j)&&R.begin(P,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),He.enabled===!0&&He.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(He.cameraAutoUpdate===!0&&He.updateCamera(F),F=He.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,F,Q),E=Me.get(A,_.length),E.init(F),E.state.textureUnits=J.getTextureUnits(),_.push(E),pe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ne.setFromProjectionMatrix(pe,zi,F.reversedDepth),ue=this.localClippingEnabled,oe=qe.init(this.clippingPlanes,ue),M=we.get(A,C.length),M.init(),C.push(M),He.enabled===!0&&He.isPresenting===!0){let Fe=P.xr.getDepthSensingMesh();Fe!==null&&Rf(Fe,F,-1/0,P.sortObjects)}Rf(A,F,0,P.sortObjects),M.finish(),O!==null&&O.updateLights(E.state.lightsArray),P.sortObjects===!0&&M.sort(ye,Ie),rt=He.enabled===!1||He.isPresenting===!1||He.hasDepthSensing()===!1,rt&&pt.addToRenderList(M,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),oe===!0&&qe.beginShadows();let X=E.state.shadowsArray;if(nt.render(X,A,F),oe===!0&&qe.endShadows(),(W&&R.hasRenderPass())===!1){let Fe=M.opaque,Ae=M.transmissive;if(E.setupLights(),F.isArrayCamera){let ze=F.cameras;if(Ae.length>0)for(let Ve=0,gt=ze.length;Ve<gt;Ve++){let Mt=ze[Ve];Fm(Fe,Ae,A,Mt)}rt&&pt.render(A);for(let Ve=0,gt=ze.length;Ve<gt;Ve++){let Mt=ze[Ve];km(M,A,Mt,Mt.viewport)}}else Ae.length>0&&Fm(Fe,Ae,A,F),rt&&pt.render(A),km(M,A,F)}Q!==null&&V===0&&(J.updateMultisampleRenderTarget(Q),J.updateRenderTargetMipmap(Q)),W&&R.end(P),A.isScene===!0&&A.onAfterRender(P,A,F),Pe.resetDefaultState(),Y=-1,ee=null,_.pop(),_.length>0?(E=_[_.length-1],J.setTextureUnits(E.state.textureUnits),oe===!0&&qe.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,C.pop(),C.length>0?M=C[C.length-1]:M=null,O!==null&&O.renderEnd()};function Rf(A,F,j,W){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLightProbeGrid)E.pushLightProbeGrid(A);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(ne)){W&&tt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(pe);let Fe=re.update(A),Ae=A.material;Ae.visible&&M.push(A,Fe,Ae,j,tt.z,null,F)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(ne))){let Fe=re.update(A),Ae=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),tt.copy(A.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),tt.copy(Fe.boundingSphere.center)),tt.applyMatrix4(A.matrixWorld).applyMatrix4(pe)),Array.isArray(Ae)){let ze=Fe.groups;for(let Ve=0,gt=ze.length;Ve<gt;Ve++){let Mt=ze[Ve],Be=Ae[Mt.materialIndex];Be&&Be.visible&&M.push(A,Fe,Be,j,tt.z,Mt,F)}}else Ae.visible&&M.push(A,Fe,Ae,j,tt.z,null,F)}}let Ce=A.children;for(let Fe=0,Ae=Ce.length;Fe<Ae;Fe++)Rf(Ce[Fe],F,j,W)}function km(A,F,j,W){let{opaque:X,transmissive:Ce,transparent:Fe}=A;E.setupLightsView(j),oe===!0&&qe.setGlobalState(P.clippingPlanes,j),W&&S.viewport(te.copy(W)),X.length>0&&oc(X,F,j),Ce.length>0&&oc(Ce,F,j),Fe.length>0&&oc(Fe,F,j),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Fm(A,F,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Be=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new Wn(1,1,{generateMipmaps:!0,type:Be?Wi:ci,minFilter:fs,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let Ce=E.state.transmissionRenderTarget[W.id],Fe=W.viewport||te;Ce.setSize(Fe.z*P.transmissionResolutionScale,Fe.w*P.transmissionResolutionScale);let Ae=P.getRenderTarget(),ze=P.getActiveCubeFace(),Ve=P.getActiveMipmapLevel();P.setRenderTarget(Ce),P.getClearColor(yt),bt=P.getClearAlpha(),bt<1&&P.setClearColor(16777215,.5),P.clear(),rt&&pt.render(j);let gt=P.toneMapping;P.toneMapping=Hi;let Mt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),oe===!0&&qe.setGlobalState(P.clippingPlanes,W),oc(A,j,W),J.updateMultisampleRenderTarget(Ce),J.updateRenderTargetMipmap(Ce),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let zt=0,mn=F.length;zt<mn;zt++){let Zt=F[zt],{object:Vt,geometry:zn,material:Ue,group:jn}=Zt;if(Ue.side===li&&Vt.layers.test(W.layers)){let Lt=Ue.side;Ue.side=ni,Ue.needsUpdate=!0,Om(Vt,j,W,zn,Ue,jn),Ue.side=Lt,Ue.needsUpdate=!0,Be=!0}}Be===!0&&(J.updateMultisampleRenderTarget(Ce),J.updateRenderTargetMipmap(Ce))}P.setRenderTarget(Ae,ze,Ve),P.setClearColor(yt,bt),Mt!==void 0&&(W.viewport=Mt),P.toneMapping=gt}function oc(A,F,j){let W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,Ce=A.length;X<Ce;X++){let Fe=A[X],{object:Ae,geometry:ze,group:Ve}=Fe,gt=Fe.material;gt.allowOverride===!0&&W!==null&&(gt=W),Ae.layers.test(j.layers)&&Om(Ae,F,j,ze,gt,Ve)}}function Om(A,F,j,W,X,Ce){O!==null&&X.isNodeMaterial&&O.setObject(A,X),A.onBeforeRender(P,F,j,W,X,Ce),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(P,F,j,W,A,Ce),X.transparent===!0&&X.side===li&&X.forceSinglePass===!1?(X.side=ni,X.needsUpdate=!0,P.renderBufferDirect(j,F,W,X,A,Ce),X.side=Qs,X.needsUpdate=!0,P.renderBufferDirect(j,F,W,X,A,Ce),X.side=li):P.renderBufferDirect(j,F,W,X,A,Ce),A.onAfterRender(P,F,j,W,X,Ce)}function lc(A,F,j){F.isScene!==!0&&(F=je);let W=$.get(A),X=E.state.lights,Ce=E.state.shadowsArray,Fe=X.state.version,Ae=_e.getParameters(A,X.state,Ce,F,j,E.state.lightProbeGridArray),ze=_e.getProgramCacheKey(Ae),Ve=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let gt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=me.get(A.envMap||W.environment,gt),W.envMapRotation=W.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",Qi),Ve=new Map,W.programs=Ve);let Mt=Ve.get(ze);if(Mt!==void 0){if(W.currentProgram===Mt&&W.lightsStateVersion===Fe)return Bm(A,Ae),Mt}else Ae.uniforms=_e.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,j,Ae),A.onBeforeCompile(Ae,P),Mt=_e.acquireProgram(Ae,ze),Ve.set(ze,Mt),W.uniforms=Ae.uniforms;let Be=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=qe.uniform),Bm(A,Ae),W.needsLights=wx(A),W.lightsStateVersion=Fe,W.needsLights&&(Be.ambientLightColor.value=X.state.ambient,Be.lightProbe.value=X.state.probe,Be.sunLights.value=X.state.sun,Be.sunLightShadows.value=X.state.sunShadow,Be.directionalLights.value=X.state.directional,Be.directionalLightShadows.value=X.state.directionalShadow,Be.spotLights.value=X.state.spot,Be.spotLightShadows.value=X.state.spotShadow,Be.rectAreaLights.value=X.state.rectArea,Be.ltc_1.value=X.state.rectAreaLTC1,Be.ltc_2.value=X.state.rectAreaLTC2,Be.pointLights.value=X.state.point,Be.pointLightShadows.value=X.state.pointShadow,Be.hemisphereLights.value=X.state.hemi,Be.sunShadowMatrix.value=X.state.sunShadowMatrix,Be.sunShadowCascade.value=X.state.sunShadowCascade,Be.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Be.spotLightMatrix.value=X.state.spotLightMatrix,Be.spotLightMap.value=X.state.spotLightMap,Be.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=E.state.lightProbeGridArray.length>0,W.currentProgram=Mt,W.uniformsList=null,Mt}function zm(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Xa.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Bm(A,F){let j=$.get(A);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function Mx(A,F){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;b.setFromMatrixPosition(F.matrixWorld);for(let j=0,W=A.length;j<W;j++){let X=A[j];if(X.texture!==null&&X.boundingBox.containsPoint(b))return X}return null}function Sx(A,F,j,W,X){F.isScene!==!0&&(F=je),J.resetTextureUnits();let Ce=F.fog,Fe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,Ae=Q===null?P.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Tt.workingColorSpace,ze=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ve=me.get(W.envMap||Fe,ze),gt=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Mt=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Be=!!j.morphAttributes.position,zt=!!j.morphAttributes.normal,mn=!!j.morphAttributes.color,Zt=Hi;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Zt=P.toneMapping);let Vt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,zn=Vt!==void 0?Vt.length:0,Ue=$.get(W),jn=E.state.lights;if(oe===!0&&(ue===!0||A!==ee)){let Xt=A===ee&&W.id===Y;qe.setState(W,A,Xt)}let Lt=!1;W.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==jn.state.version||Ue.outputColorSpace!==Ae||X.isBatchedMesh&&Ue.batching===!1||!X.isBatchedMesh&&Ue.batching===!0||X.isBatchedMesh&&Ue.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ue.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ue.instancing===!1||!X.isInstancedMesh&&Ue.instancing===!0||X.isSkinnedMesh&&Ue.skinning===!1||!X.isSkinnedMesh&&Ue.skinning===!0||X.isInstancedMesh&&Ue.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ue.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ue.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ue.instancingMorph===!1&&X.morphTexture!==null||Ue.envMap!==Ve||W.fog===!0&&Ue.fog!==Ce||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==qe.numPlanes||Ue.numIntersection!==qe.numIntersection)||Ue.vertexAlphas!==gt||Ue.vertexTangents!==Mt||Ue.morphTargets!==Be||Ue.morphNormals!==zt||Ue.morphColors!==mn||Ue.toneMapping!==Zt||Ue.morphTargetsCount!==zn||!!Ue.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(Lt=!0):(Lt=!0,Ue.__version=W.version);let Mi=Ue.currentProgram;Lt===!0&&(Mi=lc(W,F,X),O&&W.isNodeMaterial&&O.onUpdateProgram(W,Mi,Ue));let es=!1,ks=!1,Jr=!1,Gt=Mi.getUniforms(),dn=Ue.uniforms;if(S.useProgram(Mi.program)&&(es=!0,ks=!0,Jr=!0),W.id!==Y&&(Y=W.id,ks=!0),Ue.needsLights){let Xt=Mx(E.state.lightProbeGridArray,X);Ue.lightProbeGrid!==Xt&&(Ue.lightProbeGrid=Xt,ks=!0)}if(es||ee!==A){S.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Gt.setValue(k,"projectionMatrix",A.projectionMatrix),Gt.setValue(k,"viewMatrix",A.matrixWorldInverse);let Os=Gt.map.cameraPosition;Os!==void 0&&Os.setValue(k,be.setFromMatrixPosition(A.matrixWorld)),I.logarithmicDepthBuffer&&Gt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Gt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),ee!==A&&(ee=A,ks=!0,Jr=!0)}if(Ue.needsLights&&(jn.state.sunShadowMap.length>0&&Gt.setValue(k,"sunShadowMap",jn.state.sunShadowMap,J),jn.state.directionalShadowMap.length>0&&Gt.setValue(k,"directionalShadowMap",jn.state.directionalShadowMap,J),jn.state.spotShadowMap.length>0&&Gt.setValue(k,"spotShadowMap",jn.state.spotShadowMap,J),jn.state.pointShadowMap.length>0&&Gt.setValue(k,"pointShadowMap",jn.state.pointShadowMap,J)),X.isSkinnedMesh){Gt.setOptional(k,X,"bindMatrix"),Gt.setOptional(k,X,"bindMatrixInverse");let Xt=X.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Gt.setValue(k,"boneTexture",Xt.boneTexture,J))}X.isBatchedMesh&&(Gt.setOptional(k,X,"batchingTexture"),Gt.setValue(k,"batchingTexture",X._matricesTexture,J),Gt.setOptional(k,X,"batchingIdTexture"),Gt.setValue(k,"batchingIdTexture",X._indirectTexture,J),Gt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&Gt.setValue(k,"batchingColorTexture",X._colorsTexture,J));let Fs=j.morphAttributes;if((Fs.position!==void 0||Fs.normal!==void 0||Fs.color!==void 0)&&z.update(X,j,Mi),(ks||Ue.receiveShadow!==X.receiveShadow)&&(Ue.receiveShadow=X.receiveShadow,Gt.setValue(k,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(dn.envMapIntensity.value=F.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=gS()),ks){if(Gt.setValue(k,"toneMappingExposure",P.toneMappingExposure),Ue.needsLights&&Ex(dn,Jr),Ce&&W.fog===!0&&Xe.refreshFogUniforms(dn,Ce),Xe.refreshMaterialUniforms(dn,W,se,Z,E.state.transmissionRenderTarget[A.id]),Ue.needsLights&&Ue.lightProbeGrid){let Xt=Ue.lightProbeGrid;dn.probesSH.value=Xt.texture,dn.probesMin.value.copy(Xt.boundingBox.min),dn.probesMax.value.copy(Xt.boundingBox.max),dn.probesResolution.value.copy(Xt.resolution)}Xa.upload(k,zm(Ue),dn,J)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Xa.upload(k,zm(Ue),dn,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Gt.setValue(k,"center",X.center),Gt.setValue(k,"modelViewMatrix",X.modelViewMatrix),Gt.setValue(k,"normalMatrix",X.normalMatrix),Gt.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Xt=W.uniformsGroups;for(let Os=0,Kr=Xt.length;Os<Kr;Os++){let Hm=Xt[Os];ae.update(Hm,Mi),ae.bind(Hm,Mi)}}return Mi}function Ex(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function wx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,F,j){let W=$.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),$.get(A.texture).__webglTexture=F,$.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let j=$.get(A);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,j=0){Q=A,q=F,V=j;let W=null,X=!1,Ce=!1;if(A){let Ae=$.get(A);if(Ae.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(k.FRAMEBUFFER,Ae.__webglFramebuffer),te.copy(A.viewport),Oe.copy(A.scissor),Ne=A.scissorTest,S.viewport(te),S.scissor(Oe),S.setScissorTest(Ne),Y=-1;return}else if(Ae.__webglFramebuffer===void 0)J.setupRenderTarget(A);else if(Ae.__hasExternalTextures)J.rebindTextures(A,$.get(A.texture).__webglTexture,$.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let gt=A.depthTexture;if(Ae.__boundDepthTexture!==gt){if(gt!==null&&$.has(gt)&&(A.width!==gt.image.width||A.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(A)}}let ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ce=!0);let Ve=$.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[F])?W=Ve[F][j]:W=Ve[F],X=!0):A.samples>0&&J.useMultisampledRTT(A)===!1?W=$.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[j]:W=Ve,te.copy(A.viewport),Oe.copy(A.scissor),Ne=A.scissorTest}else te.copy(ge).multiplyScalar(se).floor(),Oe.copy(We).multiplyScalar(se).floor(),Ne=mt;if(j!==0&&(W=G),S.bindFramebuffer(k.FRAMEBUFFER,W)&&S.drawBuffers(A,W),S.viewport(te),S.scissor(Oe),S.setScissorTest(Ne),X){let Ae=$.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae.__webglTexture,j)}else if(Ce){let Ae=F;for(let ze=0;ze<A.textures.length;ze++){let Ve=$.get(A.textures[ze]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ze,Ve.__webglTexture,j,Ae)}}else if(A!==null&&j!==0){let Ae=$.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ae.__webglTexture,j)}Y=-1};function Gm(A){let F=$.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=I.textureFormatReadable(A.format),F.__typeReadable=I.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,j,W,X,Ce,Fe,Ae=0){if(!(A&&A.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=$.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze){S.bindFramebuffer(k.FRAMEBUFFER,ze);try{let Ve=A.textures[Ae],gt=Ve.format,Mt=Ve.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ae);let Be=Gm(Ve);if(Be.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-W&&j>=0&&j<=A.height-X&&k.readPixels(F,j,W,X,Ee.convert(gt),Ee.convert(Mt),Ce)}finally{let Ve=Q!==null?$.get(Q).__webglFramebuffer:null;S.bindFramebuffer(k.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,F,j,W,X,Ce,Fe,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=$.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze)if(F>=0&&F<=A.width-W&&j>=0&&j<=A.height-X){S.bindFramebuffer(k.FRAMEBUFFER,ze);let Ve=A.textures[Ae],gt=Ve.format,Mt=Ve.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ae);let Be=Gm(Ve);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,zt),k.bufferData(k.PIXEL_PACK_BUFFER,Ce.byteLength,k.STREAM_READ),k.readPixels(F,j,W,X,Ee.convert(gt),Ee.convert(Mt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let mn=Q!==null?$.get(Q).__webglFramebuffer:null;S.bindFramebuffer(k.FRAMEBUFFER,mn);let Zt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await wg(k,Zt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,zt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ce),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(zt),k.deleteSync(Zt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,j=0){let W=Math.pow(2,-j),X=Math.floor(A.image.width*W),Ce=Math.floor(A.image.height*W),Fe=F!==null?F.x:0,Ae=F!==null?F.y:0;J.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Fe,Ae,X,Ce),S.unbindTexture()},this.copyTextureToTexture=function(A,F,j=null,W=null,X=0,Ce=0){let Fe,Ae,ze,Ve,gt,Mt,Be,zt,mn,Zt=A.isCompressedTexture?A.mipmaps[Ce]:A.image;if(j!==null)Fe=j.max.x-j.min.x,Ae=j.max.y-j.min.y,ze=j.isBox3?j.max.z-j.min.z:1,Ve=j.min.x,gt=j.min.y,Mt=j.isBox3?j.min.z:0;else{let dn=Math.pow(2,-X);Fe=Math.floor(Zt.width*dn),Ae=Math.floor(Zt.height*dn),A.isDataArrayTexture?ze=Zt.depth:A.isData3DTexture?ze=Math.floor(Zt.depth*dn):ze=1,Ve=0,gt=0,Mt=0}W!==null?(Be=W.x,zt=W.y,mn=W.z):(Be=0,zt=0,mn=0);let Vt=Ee.convert(F.format),zn=Ee.convert(F.type),Ue;F.isData3DTexture?(J.setTexture3D(F,0),Ue=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(J.setTexture2DArray(F,0),Ue=k.TEXTURE_2D_ARRAY):(J.setTexture2D(F,0),Ue=k.TEXTURE_2D),S.activeTexture(k.TEXTURE0),S.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),S.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),S.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let jn=S.getParameter(k.UNPACK_ROW_LENGTH),Lt=S.getParameter(k.UNPACK_IMAGE_HEIGHT),Mi=S.getParameter(k.UNPACK_SKIP_PIXELS),es=S.getParameter(k.UNPACK_SKIP_ROWS),ks=S.getParameter(k.UNPACK_SKIP_IMAGES);S.pixelStorei(k.UNPACK_ROW_LENGTH,Zt.width),S.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Zt.height),S.pixelStorei(k.UNPACK_SKIP_PIXELS,Ve),S.pixelStorei(k.UNPACK_SKIP_ROWS,gt),S.pixelStorei(k.UNPACK_SKIP_IMAGES,Mt);let Jr=A.isDataArrayTexture||A.isData3DTexture,Gt=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let dn=$.get(A),Fs=$.get(F),Xt=$.get(dn.__renderTarget),Os=$.get(Fs.__renderTarget);S.bindFramebuffer(k.READ_FRAMEBUFFER,Xt.__webglFramebuffer),S.bindFramebuffer(k.DRAW_FRAMEBUFFER,Os.__webglFramebuffer);for(let Kr=0;Kr<ze;Kr++)Jr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$.get(A).__webglTexture,X,Mt+Kr),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$.get(F).__webglTexture,Ce,mn+Kr)),k.blitFramebuffer(Ve,gt,Fe,Ae,Be,zt,Fe,Ae,k.DEPTH_BUFFER_BIT,k.NEAREST);S.bindFramebuffer(k.READ_FRAMEBUFFER,null),S.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||$.has(A)){let dn=$.get(A),Fs=$.get(F);S.bindFramebuffer(k.READ_FRAMEBUFFER,D),S.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let Xt=0;Xt<ze;Xt++)Jr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dn.__webglTexture,X,Mt+Xt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dn.__webglTexture,X),Gt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fs.__webglTexture,Ce,mn+Xt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Fs.__webglTexture,Ce),X!==0?k.blitFramebuffer(Ve,gt,Fe,Ae,Be,zt,Fe,Ae,k.COLOR_BUFFER_BIT,k.NEAREST):Gt?k.copyTexSubImage3D(Ue,Ce,Be,zt,mn+Xt,Ve,gt,Fe,Ae):k.copyTexSubImage2D(Ue,Ce,Be,zt,Ve,gt,Fe,Ae);S.bindFramebuffer(k.READ_FRAMEBUFFER,null),S.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Gt?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Ue,Ce,Be,zt,mn,Fe,Ae,ze,Vt,zn,Zt.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Ue,Ce,Be,zt,mn,Fe,Ae,ze,Vt,Zt.data):k.texSubImage3D(Ue,Ce,Be,zt,mn,Fe,Ae,ze,Vt,zn,Zt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ce,Be,zt,Fe,Ae,Vt,zn,Zt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ce,Be,zt,Zt.width,Zt.height,Vt,Zt.data):k.texSubImage2D(k.TEXTURE_2D,Ce,Be,zt,Fe,Ae,Vt,zn,Zt);S.pixelStorei(k.UNPACK_ROW_LENGTH,jn),S.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt),S.pixelStorei(k.UNPACK_SKIP_PIXELS,Mi),S.pixelStorei(k.UNPACK_SKIP_ROWS,es),S.pixelStorei(k.UNPACK_SKIP_IMAGES,ks),Ce===0&&F.generateMipmaps&&k.generateMipmap(Ue),S.unbindTexture()},this.initRenderTarget=function(A){$.get(A).__webglFramebuffer===void 0&&J.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?J.setTextureCube(A,0):A.isData3DTexture?J.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?J.setTexture2DArray(A,0):J.setTexture2D(A,0),S.unbindTexture()},this.resetState=function(){q=0,V=0,Q=null,S.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};function Vh(n,e=Math.PI/3){let t=n.index?n.toNonIndexed():n,i=t.attributes.position,s=i.count,r;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)r=i.array;else{r=new Float64Array(s*3);for(let b=0;b<s;b++)r[3*b+0]=i.getX(b),r[3*b+1]=i.getY(b),r[3*b+2]=i.getZ(b)}let a=Math.cos(e),o=(1+1e-10)*100,c=s/3,u=new Float64Array(c*3);for(let b=0;b<c;b++){let M=9*b,E=r[M+0],C=r[M+1],_=r[M+2],R=r[M+3],P=r[M+4],L=r[M+5],O=r[M+6],G=r[M+7],D=r[M+8],U=O-R,q=G-P,V=D-L,Q=E-R,Y=C-P,ee=_-L,te=q*ee-V*Y,Oe=V*Q-U*ee,Ne=U*Y-q*Q,yt=1/(Math.sqrt(te*te+Oe*Oe+Ne*Ne)||1);u[3*b+0]=te*yt,u[3*b+1]=Oe*yt,u[3*b+2]=Ne*yt}let f=new Int32Array(s),p=new Float64Array(s*3),d=1;for(;d<s*2;)d<<=1;let h=d-1,x=new Int32Array(d),y=0;for(let b=0;b<s;b++){let M=3*b,E=Math.trunc(r[M+0]*o),C=Math.trunc(r[M+1]*o),_=Math.trunc(r[M+2]*o),R=(Math.imul(E,73856093)^Math.imul(C,19349663)^Math.imul(_,83492791))&h;for(;;){let P=x[R];if(P===0){let O=3*y;p[O+0]=E,p[O+1]=C,p[O+2]=_,x[R]=y+1,f[b]=y++;break}let L=3*(P-1);if(p[L+0]===E&&p[L+1]===C&&p[L+2]===_){f[b]=P-1;break}R=R+1&h}}let g=new Int32Array(y+1);for(let b=0;b<s;b++)g[f[b]+1]++;for(let b=0;b<y;b++)g[b+1]+=g[b];let m=new Int32Array(s),v=g.slice(0,y);for(let b=0;b<c;b++){let M=3*b;m[v[f[M+0]]++]=b,m[v[f[M+1]]++]=b,m[v[f[M+2]]++]=b}let T=new Float32Array(s*3);for(let b=0;b<c;b++){let M=3*b,E=u[M+0],C=u[M+1],_=u[M+2];for(let R=0;R<3;R++){let P=M+R,L=f[P],O=0,G=0,D=0;for(let q=g[L],V=g[L+1];q<V;q++){let Q=3*m[q],Y=u[Q+0],ee=u[Q+1],te=u[Q+2];E*Y+C*ee+_*te>a&&(O+=Y,G+=ee,D+=te)}let U=1/(Math.sqrt(O*O+G*G+D*D)||1);T[3*P+0]=O*U,T[3*P+1]=G*U,T[3*P+2]=D*U}}return t.setAttribute("normal",new Kn(T,3,!1)),t}var ce=0,Dt=.25,ve=.5,ke=.75,w=1,Wh=new et,Xh=new Ct,qh=new Vn,Mp=new gi,c1=new N,Sp=new N,ps=class{constructor(){this.pos=[],this.nor=[],this.col=[]}geo(e,t,i=w,s=0,r=0,a=0,o={}){if(e.index&&(e=e.toNonIndexed()),Mp.set(o.rx||0,o.ry||0,o.rz||0),qh.setFromEuler(Mp),Sp.set(o.sx||1,o.sy||1,o.sz||1),Xh.compose(c1.set(s,r,a),qh,Sp),e=e.clone().applyMatrix4(Xh),o.warp){let f=e.attributes.position;for(let p=0;p<f.count;p++){let d=o.warp(f.getX(p),f.getY(p),f.getZ(p));f.setXYZ(p,d[0],d[1],d[2])}e=Vh(e,o.crease||.7)}Wh.set(t);let c=e.attributes.position.array,u=e.attributes.normal.array;for(let f=0;f<c.length;f+=3)this.pos.push(c[f],c[f+1],c[f+2]),this.nor.push(u[f],u[f+1],u[f+2]),this.col.push(Wh.r,Wh.g,Wh.b,i);return this}box(e,t,i,s,r,a,o,c,u){return this.geo(new ti(e,t,i),o,c,s,r+t/2,a,u)}rbox(e,t,i,s,r,a,o,c,u=.08,f){let p=new Pn,d=e/2-u,h=t/2-u;p.moveTo(-d,-h),p.lineTo(d,-h),p.lineTo(d,h),p.lineTo(-d,h),p.closePath();let x=new us(p,{depth:i-2*u,bevelEnabled:!0,bevelThickness:u,bevelSize:u,bevelSegments:2,curveSegments:1});return x.translate(0,0,-(i-2*u)/2),this.geo(Vh(x,.9),o,c,s,r+t/2,a,f)}cyl(e,t,i,s,r,a,o,c,u={}){return this.geo(new xt(t,e,i,u.seg||10,1,!!u.open),o,c,s,r+(u.mid?0:i/2),a,u)}ball(e,t,i,s,r,a,o={}){return this.geo(new Ps(e,o.seg||10,o.seg2||7),r,a,t,i,s,o)}blob(e,t,i,s,r,a,o={}){return this.geo(new dl(e,o.d===void 0?1:o.d),r,a,t,i,s,o)}torus(e,t,i,s,r,a,o,c={}){return this.geo(new Fr(e,t,c.seg||6,c.seg2||14,c.arc||Math.PI*2),a,o,i,s,r,c)}side(e,t,i,s,{r=.08,taper:a=0,y0:o=0,x:c=0,crease:u=.6,warp:f}={}){let p=new Pn;e.forEach((x,y)=>y?p.lineTo(x[0],x[1]):p.moveTo(x[0],x[1])),p.closePath();let d=new us(p,{depth:t-2*r,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:2,curveSegments:4});d.translate(0,0,-(t-2*r)/2),d.rotateY(Math.PI/2);let h=d.attributes.position;for(let x=0;x<h.count;x++){let y=h.getY(x),g=h.getX(x)*(1-a*Math.max(0,y-o)),m=y,v=h.getZ(x);f&&([g,m,v]=f(g,m,v)),h.setXYZ(x,g+c,m,v)}return this.geo(Vh(d,u),i,s)}wheel(e,t,i=.34,s=.24,r="#c9ced6"){this.geo(new xt(i,i,s,14),"#1b1d22",w,e,i,t,{rz:Math.PI/2});let a=Math.sign(e)||1;return this.geo(new xt(i*.6,i*.52,.05,10),r,ke,e+a*(s/2+.005),i,t,{rz:-a*Math.PI/2}),this}quad(e,t,i,s,r,a,o,c){return this.geo(new oi(e,t),a,o,i,s,r,c)}build(){let e=new qt;return e.setAttribute("position",new it(this.pos,3)),e.setAttribute("normal",new it(this.nor,3)),e.setAttribute("color",new it(this.col,4)),e}},It="#ffffff",Ht="#1d2027",$n="#1c2733",ii="#ff2a20",rr="#fff2cc",vi="#dfe4ea",Ds="#ff9a1f";function $a(n,{w:e=1.86,l:t=3.9,belt:i=.92,top:s=1.46,sill:r=.3,body:a,cabin:o,roof:c,r:u=.1,wr:f=.34,wz:p,hub:d,tail:h="bar",color:x=It,mat:y=ce,plate:g=!0}){a=a||[[.02,r],[0,.55],[.06,i-.06],[.2,i],[t-1,i],[t-.25,i-.16],[t-.02,i-.34],[t,r+.1],[t-.06,r]],n.side(a,e,x,y,{r:u,taper:.05,y0:.6}),o=o||[[.22,i-.05],[.5,s-.07],[2.05,s-.07],[2.85,i-.05]],n.side(o,e-.16,$n,Dt,{r:.06,taper:.2,y0:i}),c=c||[[.44,s-.1],[.56,s],[1.98,s],[2.14,s-.1]],n.side(c,(e-.16)*(1-.2*(s-i))+.05,x,y,{r:.05});let m=o,v=(e-.16)/2,T=v*(1-.2*(s-i));for(let b of[-1,1])sn(n,b*(v+.005),i-.02,-m[0][0]-.03,b*(T+.005),s-.08,-m[1][0]-.04,.1,x,y),sn(n,b*(v+.005),i-.02,-m[3][0]+.06,b*(T+.005),s-.08,-m[2][0]+.04,.07,x,y),sn(n,b*(v+.008),i-.02,-(m[1][0]+m[2][0])/2-.1,b*(T+.008),s-.08,-(m[1][0]+m[2][0])/2,.08,Ht,w),n.rbox(.16,.13,.1,b*(e/2+.09),i+.02,-m[3][0]+.42,x,y,.03),n.box(.02,.035,.2,b*(e/2-0),.74,-1.75,vi,ke);if(n.rbox(e+.03,.2,.16,0,r+.02,-.03,Ht,w,.05),n.rbox(e+.03,.2,.16,0,r+.02,-t+.04,Ht,w,.05),g&&(n.box(.5,.13,.02,0,.56,.012,"#f4f4f0",w),n.box(.44,.02,.022,0,.59,.014,"#a5342f",w),n.box(.44,.02,.022,0,.64,.014,"#a5342f",w)),h==="bar")for(let b of[-1,1])n.rbox(.42,.13,.06,b*(e/2-.27),.7,-.03,ii,ve,.025);else if(h==="tall")for(let b of[-1,1])n.rbox(.15,.42,.06,b*(e/2-.13),.6,-.04,ii,ve,.03);else if(h==="line")n.rbox(e-.24,.07,.05,0,.76,-.02,ii,ve,.02);else if(h==="round")for(let b of[-1,1])for(let M of[0,1])n.geo(new xt(.09,.09,.05,12),M?ii:Ds,ve,b*(e/2-.2-M*.22),.68,-.01,{rx:Math.PI/2});for(let b of[-1,1])n.rbox(.38,.14,.08,b*(e/2-.28),i-.32,-t+.06,rr,ve,.03);p=p||[.72,t-.78];for(let b of p)for(let M of[-1,1])n.geo(new xt(f+.07,f+.07,.1,14),"#14161a",w,M*(e/2-.05),f,-b,{rz:Math.PI/2}),n.wheel(M*(e/2-.09),-b,f,.22,d)}function sn(n,e,t,i,s,r,a,o,c,u){let f=new N(s-e,r-t,a-i),p=f.length(),d=new ti(.045,p,o);d.applyQuaternion(new Vn().setFromUnitVectors(new N(0,1,0),f.normalize())),d.translate((e+s)/2,(t+r)/2,(i+a)/2),n.geo(d,c,u)}var $t={};$t.car0=n=>$a(n,{l:3.6,w:1.78,belt:.95,top:1.5,tail:"tall",cabin:[[.08,.9],[.3,1.43],[1.95,1.43],[2.7,.9]],roof:[[.24,1.4],[.34,1.5],[1.88,1.5],[2.04,1.4]],body:[[.02,.3],[0,.55],[.03,.92],[.16,.95],[2.65,.95],[3.3,.82],[3.58,.6],[3.6,.4],[3.54,.3]]});$t.car1=n=>$a(n,{l:4.35,belt:.92,top:1.42,tail:"bar",body:[[.02,.3],[0,.58],[.05,.88],[.2,.94],[1,.94],[3.2,.92],[4,.78],[4.33,.58],[4.35,.4],[4.28,.3]],cabin:[[.75,.88],[1.3,1.36],[2.5,1.36],[3.3,.86]],roof:[[1.2,1.33],[1.34,1.42],[2.44,1.42],[2.62,1.32]],wz:[.82,3.5]});$t.car2=n=>{$a(n,{l:4.3,belt:.95,top:1.48,tail:"tall",cabin:[[.05,.9],[.26,1.41],[2.45,1.41],[3.2,.9]],roof:[[.2,1.38],[.3,1.48],[2.38,1.48],[2.55,1.38]],body:[[.02,.3],[0,.55],[.03,.92],[.16,.95],[3.2,.95],[3.95,.8],[4.28,.6],[4.3,.4],[4.22,.3]],wz:[.8,3.45]});for(let e of[-1,1])n.box(.05,.05,1.9,e*.62,1.5,-1.35,vi,ke)};$t.car3=n=>$a(n,{l:4.1,w:1.94,belt:1.12,top:1.72,sill:.42,wr:.4,tail:"line",cabin:[[.12,1.06],[.42,1.65],[2.3,1.65],[3,1.06]],roof:[[.36,1.62],[.48,1.72],[2.22,1.72],[2.4,1.62]],body:[[.02,.42],[0,.7],[.04,1.08],[.18,1.12],[3,1.12],[3.8,.98],[4.08,.76],[4.1,.5],[4.02,.42]],wz:[.8,3.28]});$t.speeder=n=>{$a(n,{l:4.5,w:1.94,belt:.82,top:1.24,sill:.24,tail:"line",wr:.36,hub:"#7d8590",cabin:[[.6,.78],[1.35,1.18],[2.3,1.18],[3.3,.76]],roof:[[1.24,1.15],[1.4,1.24],[2.24,1.24],[2.46,1.15]],body:[[.02,.24],[0,.5],[.05,.8],[.2,.84],[1,.84],[3.2,.8],[4.1,.66],[4.48,.48],[4.5,.32],[4.44,.24]],wz:[.86,3.62]}),n.rbox(1.7,.05,.3,0,1.03,-.22,"#17191e",w,.02);for(let e of[-1,1])n.box(.06,.2,.12,e*.6,.84,-.24,"#17191e",w),n.cyl(.05,.05,.12,e*.55,.34,.06,vi,ke,{rx:Math.PI/2,mid:1})};$t.van=n=>{n.side([[0,.36],[0,2.2],[.1,2.3],[3.3,2.3],[4,1.45],[4.9,1.2],[5.05,.9],[5.05,.36]],2,It,ce,{r:.09,taper:.04,y0:1}),n.side([[3.36,1.5],[3.36,2.16],[3.46,2.16],[4.06,1.4]],1.96,$n,Dt,{r:.03,taper:.05,y0:1});for(let e of[-1,1])n.box(.7,.66,.02,e*.42,1.34,.012,$n,Dt),n.rbox(.13,.5,.05,e*.87,.75,0,ii,ve,.03),n.rbox(.3,.16,.06,e*.72,.86,-5.04,rr,ve,.03),n.wheel(e*.86,-.95,.37,.24),n.wheel(e*.86,-4.1,.37,.24),n.rbox(.14,.24,.1,e*1.1,1.3,-3.8,Ht,w,.03);n.box(.03,1.75,.02,0,.5,.014,Ht,w),n.rbox(2.04,.2,.16,0,.32,-.02,Ht,w,.05),n.box(.5,.13,.02,0,.56,.07,"#f4f4f0",w)};$t.pepe=n=>{$a(n,{l:3.5,w:1.62,belt:.96,top:1.52,color:"#cdbb93",mat:ce,tail:"round",hub:"#e6e2d6",cabin:[[.2,.92],[.42,1.45],[1.9,1.45],[2.35,.92]],roof:[[.36,1.42],[.48,1.52],[1.82,1.52],[1.98,1.42]],body:[[.02,.32],[0,.6],[.06,.92],[.2,.96],[2.4,.96],[3.2,.9],[3.44,.78],[3.5,.45],[3.44,.32]]}),n.ball(.17,-.36,1.23,-.62,"#e7b48f",w),n.cyl(.3,.3,.03,-.36,1.34,-.62,"#6b5338",w),n.cyl(.18,.15,.14,-.36,1.36,-.62,"#6b5338",w),n.box(.9,.02,.3,0,1,-.36,"#8c3b36",w),n.box(.36,.2,.02,.42,.7,.02,"#f4f0e0",w)};$t.ambulance=n=>{n.side([[0,.36],[0,2.3],[.1,2.4],[3.7,2.4],[4.3,1.5],[5.2,1.24],[5.35,.9],[5.35,.36]],2.06,"#ffe14a",ce,{r:.09,taper:.03,y0:1}),n.side([[3.76,1.56],[3.76,2.24],[3.86,2.24],[4.38,1.46]],2.02,$n,Dt,{r:.03,taper:.05,y0:1});let e=["#d8402f","#ffe14a"];for(let t=0;t<8;t++)n.box(.255,.3,.02,-.9+t*.257,.72,.016,e[t%2],w);for(let t of[-1,1]){n.box(.6,.55,.02,t*.42,1.5,.014,$n,Dt),n.rbox(.13,.4,.05,t*.9,1.1,0,ii,ve,.03),n.rbox(.3,.16,.06,t*.74,.88,-5.34,rr,ve,.03),n.wheel(t*.88,-1,.38,.24),n.wheel(t*.88,-4.4,.38,.24);for(let i=0;i<11;i++)n.box(.02,.26,.32,t*1.032,.8,-.35-i*.325,e[(i+1)%2],w);n.rbox(.5,.18,.3,t*.55,2.42,-.3,"#2b6cff",ve,.05),n.rbox(.5,.18,.3,t*.55,2.42,-3.4,"#2b6cff",ve,.05)}n.box(1,.4,.02,0,1.92,.03,"#ffffff",w);for(let t of[-.32,-.08])n.box(.07,.28,.02,t,1.98,.045,"#d8402f",w);for(let[t,i,s,r]of[[.22,2.2,.24,.06],[.31,2.12,.06,.12],[.22,2.09,.24,.06],[.13,2,.06,.12],[.22,1.98,.24,.06]])n.box(s,r,.02,t,i,.045,"#d8402f",w)};$t.police=n=>{$t.car2(n);for(let e of[-1,1])n.box(.02,.22,2.6,e*.925,.56,-2,"#2f6fd0",w),n.rbox(.42,.13,.22,e*.3,1.5,-1.5,"#2b6cff",ve,.04);n.box(1.1,.16,.02,0,.74,.02,"#2f6fd0",w)};$t.truck=n=>{n.rbox(2.42,2.5,8.2,0,1.05,-4.15,It,ce,.06);for(let e of[-1,1])n.box(1.12,2.2,.02,e*.58,1.2,.012,"#e9ecef",ce);n.box(.03,2.2,.03,0,1.2,.016,Ht,w);for(let e of[-1,1])for(let t of[.18,.9])n.box(.035,2.2,.04,e*t,1.2,.02,vi,ke);u1(n),Ep(n,8.45,"#e8ebef")};function u1(n){n.box(2.36,.16,8,0,.86,-4.1,Ht,w),n.rbox(2.3,.14,.1,0,.48,-.05,"#b9bec6",ke,.03);for(let e=0;e<8;e++)n.box(.28,.12,.02,-.98+e*.28,.5,.008,e%2?"#f4f4f0":"#d8402f",w);for(let e of[-1,1]){n.rbox(.46,.16,.06,e*.86,.72,-.02,ii,ve,.03);for(let t of[-1.3,-2.45,-3.6])n.wheel(e*.95,t,.5,.36);n.box(.03,.5,.55,e*.95,.25,-.7,Ht,w)}}function Ep(n,e,t){n.side([[e,.6],[e,3.1],[e+.5,3.4],[e+1.3,3.3],[e+2,2.9],[e+2.15,1.7],[e+2.25,.6]],2.36,t,ke,{r:.1}),n.side([[e+1.95,1.75],[e+1.86,2.8],[e+2.02,2.8],[e+2.2,1.75]],2.2,$n,Dt,{r:.02});for(let i of[-1,1])n.box(.03,.8,.8,i*1.185,1.85,-e-1.35,$n,Dt),n.wheel(i*.95,-e-1.6,.5,.36),n.rbox(.36,.2,.06,i*.85,.85,-e-2.26,rr,ve,.03),n.rbox(.14,.5,.16,i*1.32,2,-e-1.95,Ht,w,.03)}$t.chouxtruck=n=>{u1(n),Ep(n,8.45,"#3f9a5d");for(let e of[-1,1])n.box(.08,1.1,8.1,e*1.17,1.02,-4.1,"#7a5a3a",w);n.box(2.36,.85,.08,0,1.02,-.05,"#8a6844",w),n.box(2.36,1.1,.08,0,1.02,-8.1,"#7a5a3a",w);for(let e=0;e<46;e++){let t=e*2.4,i=-.4-e%16*.5;n.blob(.36+e%3*.05,Math.sin(t)*.86,1.9+e%5*.09,i,e%2?"#7ec04b":"#5fa53a",w)}};$t.caravan=n=>{n.side([[0,.55],[-.02,1.2],[.25,2.35],[.6,2.55],[3.4,2.55],[3.85,2.2],[3.95,.55]],2.16,"#f3efe4",ke,{r:.12}),n.box(2.18,.22,3.5,0,1,-1.95,"#d8743a",w),n.rbox(1.3,.62,.06,0,1.45,-.06,$n,Dt,.05,{rx:.12});for(let t of[-1,1])n.rbox(.16,.32,.06,t*.9,.72,.02,ii,ve,.03),n.wheel(t*.95,-2.1,.34,.24),n.box(.02,.55,1,t*1.085,1.45,-1.9,$n,Dt);n.geo(new xt(.28,.28,.1,12),"#23262d",w,0,.98,.04,{rx:Math.PI/2}),n.box(.1,.1,1.1,0,.45,-4.4,Ht,w);let e=new ps;$t.car2(e),Xr(n,e,0,0,-4.9)};function Xr(n,e,t,i,s,r=0,a=0,o=1){Xh.compose(c1.set(t,i,s),qh.setFromEuler(Mp.set(0,r,a)),Sp.set(o,o,o));let c=new N;for(let u=0;u<e.pos.length;u+=3)c.set(e.pos[u],e.pos[u+1],e.pos[u+2]).applyMatrix4(Xh),n.pos.push(c.x,c.y,c.z),c.set(e.nor[u],e.nor[u+1],e.nor[u+2]).applyQuaternion(qh),n.nor.push(c.x,c.y,c.z);for(let u of e.col)n.col.push(u)}$t.convoi=n=>{n.box(5.2,.3,11.4,0,.85,-5.9,"#d9a514",ce),n.box(5.2,.3,.12,0,.5,-.1,"#f4f4f0",w);for(let t=0;t<9;t++)n.box(.3,.3,.02,-2.4+t*.6,.5,-.02,"#d8402f",w);for(let t of[-1,1]){for(let i=0;i<6;i++)n.wheel(t*2.2,-1.2-i*1.25,.46,.4);n.rbox(.5,.2,.08,t*2.2,.9,0,ii,ve,.03),n.rbox(.34,.26,.34,t*2.3,1.16,-.4,Ds,ve,.08)}n.box(3,.62,.06,0,1.2,-.05,"#ffd02e",w),n.geo(new xt(1.7,.7,5.6,14,1),"#f7f3ea",w,0,2.3,-5.9,{rx:Math.PI/2});for(let t=0;t<5;t++)n.geo(new xt(1.72-t*.2,1.63-t*.2,.32,14,1,!0),"#d9352b",w,0,2.3,-3.6-t*1,{rx:Math.PI/2});for(let t=0;t<26;t++){let i=t*2.399,s=1.5*Math.sqrt(t/26);n.rbox(.3,.3,1.9,Math.cos(i)*s,2.15+Math.sin(i)*s,-2.4+t%4*.22,t%3?"#ffd34d":"#f2b92e",w,.04,{rx:Math.sin(i)*.18,ry:-Math.cos(i)*.18})}let e=new ps;Ep(e,11.8,"#d9a514"),Xr(n,e,0,0,0)};$t.tracteur=n=>{for(let e of[-1,1])n.wheel(e*.95,-.95,.86,.46,"#e8c23a"),n.wheel(e*.78,-3.25,.48,.3,"#e8c23a"),n.rbox(.52,.1,1.5,e*.9,1.72,-.95,It,ce,.04),n.rbox(.2,.16,.06,e*.9,1.5,-.16,ii,ve,.03);n.rbox(.95,.85,2.3,0,.85,-2.75,It,ce,.1),n.box(.9,.5,1.4,0,.7,-1,Ht,w),n.side([[.35,1.5],[.42,2.75],[1.75,2.75],[1.9,1.5]],1.25,$n,Dt,{r:.05}),n.rbox(1.4,.1,1.6,0,2.74,-1.08,It,ce,.04),n.cyl(.06,.06,.9,.3,1.7,-3.1,Ht,ke),n.rbox(.24,.16,.24,0,2.85,-.7,Ds,ve,.05),n.box(.6,.3,.06,0,1.05,0,"#ff6a1a",w)};$t.velo=n=>{for(let t of[-.32,-1.42])n.torus(.33,.035,0,.35,t,Ht,w,{ry:Math.PI/2,seg2:16});let e="#e9e9e9";sn(n,0,.35,-.32,0,.85,-.6,.05,It,ce),sn(n,0,.42,-.85,0,.85,-.6,.05,It,ce),sn(n,0,.42,-.85,0,.9,-1.25,.05,It,ce),sn(n,0,.35,-1.42,0,1.05,-1.22,.05,e,ke),n.box(.5,.04,.05,0,1.03,-1.2,Ht,w),n.rbox(.42,.56,.26,0,.98,-.68,It,ce,.08,{rx:-.35}),n.ball(.15,0,1.68,-.95,"#e7b48f",w),n.ball(.17,0,1.74,-.94,"#f4f4f0",w,{sy:.7});for(let t of[-1,1])sn(n,t*.13,.98,-.62,t*.13,.45,-.8-t*.12,.14,"#2b3a55",w),sn(n,t*.2,1.42,-.8,t*.22,1.05,-1.18,.09,"#e7b48f",w);n.box(.1,.07,.04,0,.78,-.2,ii,ve)};$t.p_titine=n=>{n.side([[.06,.36],[0,.62],[.1,.9],[.42,1],[2.3,1],[3,.86],[3.34,.66],[3.38,.44],[3.3,.36]],1.36,It,ce,{r:.16}),n.side([[.2,.94],[.36,1.36],[.72,1.66],[1.5,1.7],[2,1.5],[2.4,.94]],1.3,$n,Dt,{r:.12,taper:.16,y0:1}),n.side([[.26,1.28],[.42,1.52],[.8,1.74],[1.46,1.77],[1.98,1.56],[1.9,1.44],[1.4,1.6],[.8,1.58],[.5,1.4]],1.2,"#f6efdc",ke,{r:.09,taper:.05,y0:1.4});for(let e of[-1,1]){for(let[t,i]of[[.62,1],[2.72,1.05]])n.geo(new Ps(.5*i,14,8,0,Math.PI*2,0,Math.PI/2),It,ce,e*.68,.4,-t,{sx:.46,sz:1.04});n.wheel(e*.72,-.62,.32,.2,"#f4f1e8"),n.wheel(e*.72,-2.72,.32,.2,"#f4f1e8"),sn(n,e*.655,.95,-.24,e*.57,1.55,-.62,.09,It,ce),sn(n,e*.655,.95,-2.36,e*.57,1.52,-1.94,.07,It,ce),sn(n,e*.655,.95,-1.22,e*.57,1.6,-1.2,.06,It,ce),n.ball(.15,e*.52,.82,-3.24,vi,ke,{seg:12}),n.ball(.125,e*.52,.82,-3.31,rr,ve,{seg:12}),n.ball(.085,e*.6,.74,-.02,ii,ve),n.ball(.06,e*.6,.6,-0,Ds,ve),n.ball(.08,e*.8,1.06,-2.2,vi,ke,{sz:.5})}n.rbox(1.5,.1,.1,0,.42,.04,vi,ke,.04),n.rbox(1.5,.1,.1,0,.42,-3.4,vi,ke,.04),n.box(.46,.13,.02,0,.58,.04,"#f4f4f0",w),n.box(.4,.022,.022,0,.61,.044,"#a5342f",w),n.box(.4,.022,.022,0,.66,.044,"#a5342f",w),n.rbox(.5,.03,.03,0,.88,-.06,vi,ke,.01),n.rbox(.7,.2,.46,0,1.76,-1.1,"#9c6236",w,.05),n.box(.05,.21,.48,-.2,1.76,-1.1,"#5f3b20",w),n.box(.05,.21,.48,.2,1.76,-1.1,"#5f3b20",w)};$t.p_camion=n=>{n.side([[0,.4],[0,1.95],[.1,2.05],[2.5,2.05],[2.62,1.95],[3.05,1.25],[3.5,1.05],[3.6,.75],[3.6,.4]],1.76,It,ce,{r:.08}),n.side([[2.56,1.3],[2.56,1.85],[2.62,1.85],[3.04,1.22]],1.7,$n,Dt,{r:.02}),n.box(1.5,.75,.03,0,1,.01,"#fff3d0",ve),n.box(1.5,.1,.3,0,.9,.14,"#8a5a30",w);for(let e=0;e<7;e++)n.box(.255,.04,.62,-.765+e*.255,1.82,.22,e%2?"#f7f3ea":"#d9352b",w,{rx:.5});for(let e of[-1,1])n.wheel(e*.76,-.7,.34,.22),n.wheel(e*.76,-2.85,.34,.22),n.rbox(.12,.26,.05,e*.79,.56,0,ii,ve,.02),n.rbox(.26,.14,.05,e*.62,.72,-3.58,rr,ve,.02);n.geo(new xt(.42,.1,1,12),"#f7f3ea",w,0,2.55,-1.3),n.geo(new xt(.43,.34,.24,12,1,!0),"#d9352b",w,0,2.9,-1.3);for(let e=0;e<12;e++){let t=e*2.4,i=.32*Math.sqrt(e/12);n.rbox(.1,.6,.1,Math.cos(t)*i,2.86+e%3*.07,-1.3+Math.sin(t)*i,e%2?"#ffd34d":"#f2b92e",w,.02,{rz:-Math.cos(t)*.25,rx:Math.sin(t)*.25})}n.box(.46,.13,.02,0,.5,.03,"#f4f4f0",w)};$t.p_break=n=>{let e=new ps;$t.car2(e),Xr(n,e,0,0,0,0,0,.86),n.rbox(1,.34,1.5,-.1,1.34,-1.2,"#2b3040",ke,.1),n.rbox(.6,.3,.5,.32,1.34,-.45,"#b5763d",w,.05),n.rbox(.5,.24,.5,-.4,1.68,-1.1,"#3f7f9a",w,.06);for(let t of[-.7,-1.5])n.box(1.35,.04,.06,0,1.31,t,vi,ke);n.ball(.16,.2,1.1,-.2,"#d9a066",w),n.ball(.08,.2,1.05,-.06,"#f0d2a8",w),n.ball(.035,.2,1.07,.015,"#1b1d22",w);for(let t of[-1,1])n.ball(.07,.2+t*.15,1.15,-.22,"#8c5a2f",w,{sy:1.5})};$t.p_cuistax=n=>{for(let e of[-1,1]){n.torus(.34,.05,e*.72,.39,-.55,Ht,w,{ry:Math.PI/2}),n.torus(.34,.05,e*.72,.39,-2.6,Ht,w,{ry:Math.PI/2});for(let t of[-.55,-2.6])for(let i=0;i<3;i++)n.box(.02,.66,.02,e*.72,.06,t,vi,ke,{rx:i*Math.PI/3});n.box(.07,.07,2.6,e*.55,.46,-1.6,It,ce),n.box(.05,1.25,.05,e*.6,.75,-.5,It,ce),n.box(.05,1.2,.05,e*.6,.75,-2.1,It,ce),n.ball(.07,e*.58,.55,-.2,ii,ve),n.ball(.1,e*.45,.62,-2.95,rr,ve)}n.rbox(1.3,.1,.5,0,.72,-.8,It,ce,.04),n.rbox(1.3,.5,.1,0,.8,-.52,It,ce,.04),n.rbox(1.3,.1,.5,0,.72,-1.7,It,ce,.04);for(let e=0;e<8;e++)n.box(.2,.06,2,-.7+e*.2,1.96-Math.abs(e-3.5)*.025,-1.3,e%2?"#f7f3ea":It,e%2?w:ce);for(let e=0;e<8;e++)n.box(.2,.16,.03,-.7+e*.2,1.82,-.3,e%2?It:"#f7f3ea",e%2?ce:w);n.torus(.18,.025,-.3,1.05,-2.2,Ht,w,{rx:-.6});for(let[e,t,i]of[[-.3,"#2f74c4","#7a4a26"],[.32,"#d9423f","#e9c46a"]])n.rbox(.36,.5,.26,e,.8,-.85,t,w,.08),n.ball(.17,e,1.46,-.87,"#e7b48f",w),n.ball(.18,e,1.51,-.84,i,w,{sy:.85})};$t.p_tracteur=n=>{let e=new ps;$t.tracteur(e),Xr(n,e,0,0,0,0,0,.84),n.rbox(.9,.5,.5,0,.9,.15,"#a5793f",w,.05)};$t.p_roadstar=n=>{n.side([[.04,.28],[0,.5],[.08,.78],[.6,.86],[2.1,.8],[3,.64],[3.44,.46],[3.48,.34],[3.4,.28]],1.74,It,ce,{r:.13}),n.side([[.75,.78],[.75,.84],[1.95,.84],[1.95,.78]],1.3,"#2a1a16",w,{r:.03}),n.side([[1.98,.76],[1.62,1.14],[1.68,1.14],[2.12,.76]],1.4,$n,Dt,{r:.02});for(let e of[-1,1])n.wheel(e*.78,-.66,.34,.24,"#aeb6c0"),n.wheel(e*.78,-2.72,.34,.24,"#aeb6c0"),n.rbox(.46,.42,.14,e*.36,.72,-.92,"#b5763d",w,.06),n.rbox(.38,.1,.06,e*.6,.6,-0,ii,ve,.03),n.rbox(.34,.1,.08,e*.6,.5,-3.4,rr,ve,.03),n.cyl(.17,.13,.5,e*.42,.42,-.06,vi,ke,{rx:Math.PI/2,mid:1,seg:14}),n.geo(new xt(.13,.13,.02,12),Ds,ve,e*.42,.42,.2,{rx:Math.PI/2});n.ball(.17,-.36,1.22,-1.1,"#f4f4f0",ke),n.box(.24,.1,.06,-.36,1.2,-1.25,$n,Dt),n.rbox(.36,.3,.24,-.36,.78,-1.1,"#f4f4f0",w,.08),n.box(.46,.12,.02,0,.5,.03,"#f4f4f0",w)};var h1=(n,e,t,i=1)=>{n.box(.44*i,.05,.44*i,e,0,t,"#d9541e",w),n.cyl(.17*i,.05*i,.66*i,e,.04,t,"#ff6a1a",w,{seg:9}),n.cyl(.128*i,.1*i,.16*i,e,.3*i,t,"#ffffff",ve,{seg:9})},xn={};xn.hole=n=>{let e=[1.18,1.02,1.2,.95,1.12,1.05,1.22,1,1.14,.98],t=(i,s,r,a)=>{let o=new Pn;e.forEach((c,u)=>{let f=u/e.length*Math.PI*2,p=Math.cos(f)*c*i,d=Math.sin(f)*c*i*.88;u?o.lineTo(p,d):o.moveTo(p,d)}),n.geo(new Gi(o),r,a,0,s,-1.05,{rx:-Math.PI/2})};t(1.14,.03,"#7a7470",w),t(1,.036,"#3c3836",w),t(.82,.042,"#1b1918",w),t(.52,.048,"#0c0b0b",w);for(let i=0;i<9;i++){let s=i*2.1;n.blob(.07+i%3*.03,Math.cos(s)*1.25,.05,-1.05+Math.sin(s)*1.1,i%2?"#55504c":"#6d6762",w,{d:0})}};xn.cone=n=>h1(n,0,0,1);xn.barrier=n=>{for(let e=0;e<6;e++)n.box(.42,.3,.06,-1.05+e*.42,.75,0,e%2?"#f7f7f4":"#e03a26",e%2?ve:w);for(let e of[-1,1])n.box(.08,1.05,.08,e*1,0,0,"#c9ced6",ke),n.box(.12,.06,.8,e*1,0,0,Ht,w),n.ball(.12,e*1,1.2,0,Ds,ve)};xn.worksign=n=>{n.box(.08,1.1,.08,0,0,0,"#c9ced6",ke);let e=sr(.72);n.geo(e,"#e03a26",w,0,1.55,.02),n.geo(sr(.54),"#ffd42a",ve,0,1.53,.035),n.box(.07,.3,.02,-.05,1.35,.05,Ht,w,{rz:-.3}),n.blob(.09,.14,1.4,.05,Ht,w,{d:0}),n.ball(.07,-.08,1.72,.05,Ht,w)};function sr(n){let e=new Pn;return e.moveTo(0,n),e.lineTo(-n*.92,-n*.6),e.lineTo(n*.92,-n*.6),e.closePath(),new Gi(e)}xn.digger=n=>{for(let e of[-1,1])n.rbox(.42,.5,2.2,e*.68,0,-1.4,Ht,w,.12);n.rbox(1.6,.7,1.7,0,.6,-1.3,"#f3b51c",ce,.12),n.side([[1.2,1.2],[1.25,2.1],[2.05,2.1],[2.15,1.2]],.75,$n,Dt,{r:.04,x:-.4}),n.rbox(.85,.08,.95,-.4,2.1,-1.65,"#f3b51c",ce,.03),sn(n,.35,1.2,-1.9,.35,2.6,-3,.26,"#f3b51c",ce),sn(n,.35,2.6,-3,.35,1,-4,.2,"#f3b51c",ce),n.box(.7,.5,.5,.35,.5,-4,"#5b616b",ke),n.ball(.1,-.4,2.26,-1.6,Ds,ve)};xn.worker=n=>{for(let e of[-1,1])n.box(.15,.75,.17,e*.1,0,0,"#2b3a55",w);n.rbox(.42,.6,.26,0,.72,0,"#ff7a1a",w,.07),n.box(.43,.08,.27,0,.92,0,"#e9f26a",ve),n.ball(.14,0,1.47,0,"#e7b48f",w),n.ball(.17,0,1.52,0,"#f3d21c",ce,{sy:.75}),n.box(.1,.5,.1,.27,.8,.06,"#ff7a1a",w,{rz:.25}),n.box(.04,1.3,.04,.38,0,.12,"#a5793f",w),n.box(.2,.26,.03,.38,0,.12,"#8a919c",ke)};xn.panneman=n=>{for(let e of[-1,1])n.box(.14,.75,.16,e*.1,0,0,"#3a4358",w);n.rbox(.42,.6,.26,0,.72,0,"#e9f23a",ve,.07),n.ball(.14,0,1.47,0,"#e7b48f",w),n.ball(.15,0,1.53,-.02,"#5b3a22",w,{sy:.8}),n.box(.1,.5,.1,.3,1.15,0,"#e9f23a",w,{rz:-2.4})};xn.triangle=n=>{n.geo(sr(.42),"#ff2a20",ve,0,.28,.02),n.geo(sr(.26),"#ffffff",w,0,.27,.03),n.box(.5,.04,.14,0,0,0,Ht,w)};xn.boar=n=>{n.blob(.5,0,.62,0,"#4a3628",w,{d:2,sx:1.55,sy:.95,sz:.85}),n.blob(.32,-.78,.58,0,"#3f2d21",w,{sx:1.15}),n.cyl(.16,.12,.24,-1.12,.5,0,"#8a6a55",w,{rz:Math.PI/2,mid:1});for(let e of[-1,1]){n.cyl(.03,.005,.2,-1.05,.5,e*.15,"#f4f1e8",w,{rz:.4}),n.geo(new un(.09,.2,5),"#3f2d21",w,-.72,.92,e*.17),n.ball(.035,-.98,.68,e*.17,"#ffffff",ve);for(let t of[-.45,.45])n.cyl(.07,.05,.42,t,0,e*.22,"#2b1f17",w)}for(let e=0;e<6;e++)n.geo(new un(.08,.26,4),"#2b1f17",w,-.55+e*.2,1.08,0);n.torus(.09,.02,.8,.75,0,"#2b1f17",w)};xn.ice=n=>{let e=new Pn;[1,.86,1.04,.9,1,.84,1.02,.92,.98,.88].forEach((i,s)=>{let r=s/10*Math.PI*2,a=Math.cos(r)*1.45*i,o=Math.sin(r)*3.5*i;s?e.lineTo(a,o):e.moveTo(a,o)}),n.geo(new Gi(e),"#bfeaff",Dt,0,.03,-3.5,{rx:-Math.PI/2});for(let i=0;i<6;i++)n.box(.05,.012,.9+i%3*.4,-.9+i*.36,.034,-1.6-i*1.7%4.2,"#f2fbff",ve,{ry:.5-i*.2})};xn.grease=n=>{let e=(t,i,s,r,a,o)=>{let c=new Pn;for(let u=0;u<40;u++){let f=u/40*Math.PI*2,p=1+.1*Math.sin(f*3+o)+.08*Math.sin(f*5+o*2.3)+.04*Math.sin(f*9),d=Math.cos(f)*t*p,h=Math.sin(f)*i*p;u?c.lineTo(d,h):c.moveTo(d,h)}n.geo(new Gi(c),r,a,0,s,-2.5,{rx:-Math.PI/2})};e(1.85,2.6,.03,"#a8620c",Dt,0),e(1.62,2.34,.036,"#eda31c",Dt,.15),e(.8,1.1,.041,"#ffc94a",Dt,2);for(let t=0;t<7;t++)n.geo(new Na(.13+t%3*.09,10),"#ffe9a0",ve,Math.cos(t*2.3)*1.05,.043,-2.5+Math.sin(t*1.9)*1.6,{rx:-Math.PI/2});for(let t=0;t<4;t++)n.rbox(.09,.07,.6,Math.cos(t*1.7+.6)*.9,.03,-2.5+Math.sin(t*2.4)*1.5,"#ffd34d",w,.02,{ry:t*1.1})};xn.chou=n=>{n.blob(.47,0,.48,-.5,"#86cc52",w,{d:2});for(let e=0;e<7;e++)n.torus(.485,.022,0,.48,-.5,"#5a9c34",w,{ry:e*.449,seg:4,seg2:18});for(let e=0;e<6;e++){let t=e*1.05;n.geo(new Ps(.4,8,5,0,2,0,1.6),e%2?"#8fd05a":"#5a9c34",w,Math.cos(t)*.17,.42,-.5+Math.sin(t)*.17,{ry:-t,rz:.5})}};xn.baril=n=>{n.cyl(.42,.42,1,0,0,-.5,"#ff6a1a",ce,{seg:14});for(let e of[.2,.58])n.geo(new xt(.43,.43,.2,14,1,!0),"#ffffff",ve,0,e+.1,-.5)};xn.bcone=n=>h1(n,0,-.5,1.9);xn.entsign=n=>{n.box(.09,1.9,.09,0,0,0,"#c9ced6",ke),n.geo(sr(.95),"#e03a26",w,0,2.4,.02),n.geo(sr(.72),"#f7f7f2",ve,0,2.37,.035),n.box(.13,.78,.02,-.06,2.02,.05,Ht,w);let e=new Pn;e.moveTo(0,.2),e.lineTo(-.17,-.05),e.lineTo(.17,-.05),e.closePath(),n.geo(new Gi(e),Ht,w,-.06,2.78,.06),n.box(.1,.42,.02,.1,2.03,.05,Ht,w,{rz:.62})};xn.chevron=n=>{n.rbox(1.5,.95,.1,0,.45,0,"#1d2027",w,.04);for(let e of[-1,1])n.box(.09,.5,.09,e*.55,0,0,"#9aa3ae",ke);for(let e=0;e<2;e++)for(let t of[-1,1])n.box(.15,.5,.02,.3-e*.6,.92+t*.17-.25,.06,"#ffd02e",ve,{rz:-t*.75})};xn.cam=n=>{n.rbox(.55,1.9,.5,0,0,-.2,"#8d949e",ce,.06),n.rbox(.36,.3,.06,0,1.4,.06,"#11141a",Dt,.03),n.rbox(.2,.2,.06,0,1.05,.06,"#ff2a20",ve,.03),n.box(.56,.16,.52,0,.4,-.2,"#ffd02e",w)};xn.jamsign=n=>{n.box(.09,1.7,.09,0,0,0,"#c9ced6",ke),n.geo(sr(.95),"#e03a26",w,0,2.2,.02),n.geo(sr(.72),"#ffd42a",ve,0,2.17,.04);for(let e=0;e<3;e++)n.rbox(.3,.16,.03,(e-1)*.2,1.92+e%2*.2,.06,Ht,w,.01)};xn.hen=n=>{n.blob(.46,0,0,0,"#f7f4ec",w,{d:2,sy:1.05,sx:.95}),n.blob(.27,0,.5,.12,"#f7f4ec",w,{d:2});for(let e=0;e<3;e++)n.ball(.09,0,.78-Math.abs(e-1)*.05,.22-e*.13,"#e0322a",w);n.geo(new un(.09,.22,5),"#ffb02e",w,0,.48,.44,{rx:Math.PI/2}),n.ball(.07,0,.34,.36,"#e0322a",w,{sy:1.5});for(let e of[-1,1])n.ball(.1,e*.12,.57,.3,"#ffffff",w),n.ball(.045,e*.105,.56,.39,"#14161a",w),n.box(.18,.05,.05,e*.13,.66,.36,"#6b4a2a",w,{rz:e*.5}),n.geo(new Ps(.34,8,6),"#ebe6da",w,e*.46,.06,-.02,{sx:.35,sy:1,sz:.9,rz:e*.7}),n.cyl(.025,.025,.34,e*.16,-.78,.05,"#ffb02e",w),n.box(.18,.03,.2,e*.16,-.8,.1,"#ffb02e",w);for(let e=0;e<4;e++)n.geo(new un(.12,.5,5),e%2?"#ebe6da":"#f7f4ec",w,(e-1.5)*.12,.22,-.48,{rx:-.9})};var kn={};kn.cub=n=>{let e=[[0,0],[.34,0],[.37,.06],[.33,.2],[.22,.42],[.11,.6],[.05,.68],[0,.7]].map(t=>new de(t[0],t[1]));n.geo(new ka(e,12),"#c2297f",ce,0,0,0),n.ball(.07,-.12,.44,.16,"#ff9ad4",ve,{sy:1.6})};kn.frite=n=>{n.geo(new xt(.5,.06,1.1,14),"#fbf8f0",w,0,.55,0),n.geo(new xt(.515,.4,.26,14,1,!0),"#d9352b",w,0,.96,0),n.geo(new xt(.3,.19,.22,14,1,!0),"#ffd02e",w,0,.55,0,{sx:1.05,sz:1.05});for(let e=0;e<18;e++){let t=e*2.4,i=.4*Math.sqrt(e/18);n.rbox(.13,.75,.13,Math.cos(t)*i,.85+e%4*.07,Math.sin(t)*i,e%3?"#ffd34d":"#f0b429",w,.02,{rz:-Math.cos(t)*.24,rx:Math.sin(t)*.24})}n.blob(.2,.06,1.56,.1,"#fffbe6",ce,{sy:.6})};kn.graisse=n=>{n.cyl(.5,.54,.62,0,0,0,"#dfe5ec",ke,{seg:18}),n.torus(.545,.045,0,.62,0,"#f6f9fc",ke,{rx:Math.PI/2}),n.geo(new xt(.5,.5,.05,18),"#ffb81f",ve,0,.6,0);for(let e of[-1,1])n.torus(.16,.045,e*.62,.42,0,"#2a2f38",w);for(let e=0;e<6;e++){let t=e*1.05;n.rbox(.12,.55,.12,Math.cos(t)*.24,.52+e%3*.06,Math.sin(t)*.24,e%2?"#ffd34d":"#f0b429",w,.02,{rz:-Math.cos(t)*.3,rx:Math.sin(t)*.3})}n.blob(.13,.2,.5,.52,"#ffb81f",ve,{sy:1.7,sz:.5}),n.blob(.09,.2,.24,.55,"#ffb81f",ve,{sy:1.6,sz:.5}),n.blob(.07,-.12,.5,.54,"#ffb81f",ve,{sy:1.7,sz:.5})};kn.gaufre=n=>{n.rbox(1.05,.2,1.3,0,0,0,"#d9973f",w,.05);for(let e=0;e<4;e++)for(let t=0;t<5;t++)n.box(.17,.02,.18,-.37+e*.247,.19,-.5+t*.25,"#a8651f",w);n.blob(.3,0,.32,0,"#fffdf6",ce,{d:2,sy:.7}),n.blob(.18,0,.52,0,"#fffdf6",ce,{sy:.9}),n.ball(.1,.05,.7,0,"#d9262a",ce)};kn.roadstar=n=>{let e=[[0,1.5],[.12,1.36],[.27,1],[.31,.6],[.28,.2],[.2,.1],[0,.1]].map(t=>new de(t[0],t[1]));n.geo(new ka(e,14),"#f4f6fa",ce,0,0,0),n.geo(new un(.2,.42,14),"#e8413a",ce,0,1.42,0),n.ball(.13,0,.92,.22,"#54b4f0",Dt);for(let t=0;t<3;t++){let i=t*2.094;n.box(.05,.5,.36,Math.sin(i)*.38,0,Math.cos(i)*.38,"#e8413a",ce,{ry:i})}n.geo(new un(.17,.5,10),"#ffb02e",ve,0,-.14,0,{rx:Math.PI})};kn.praline=n=>{n.rbox(1,.5,.8,0,0,0,"#5b3018",ce,.16),n.rbox(.74,.14,.54,0,.44,0,"#70401f",ce,.07);for(let e=0;e<4;e++)n.box(.84,.05,.06,0,.56,-.24+e*.16,"#f7ecd8",w,{ry:.4});n.ball(.12,0,.66,0,"#b5763d",ce)};kn.speculoos=n=>{n.rbox(.95,.18,1.35,0,0,0,"#a5642c",w,.05),n.rbox(.72,.06,1.1,0,.16,0,"#bd7a3b",w,.03),n.ball(.17,0,.24,.32,"#8c4f1f",w,{sy:.4}),n.box(.34,.05,.5,0,.21,-.12,"#8c4f1f",w),n.box(.44,.05,.1,0,.21,.12,"#8c4f1f",w)};kn.pistolet=n=>{n.blob(.5,0,.3,0,"#e2a24a",w,{d:2,sx:1.15,sy:.72,sz:.9}),n.rbox(1.1,.1,.8,0,.2,0,"#f0c0c8",w,.04),n.box(1.14,.05,.84,0,.18,0,"#7ec04b",w),n.box(.7,.03,.05,0,.63,0,"#b87a2c",w),n.geo(xS(.17),"#ff3b4a",ve,0,1,0)};function xS(n){let e=new Pn;return e.moveTo(0,-n*1.1),e.bezierCurveTo(-n*2,n*.2,-n*1.2,n*1.6,0,n*.7),e.bezierCurveTo(n*1.2,n*1.6,n*2,n*.2,0,-n*1.1),new us(e,{depth:.12,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1})}kn.mayo=n=>{n.cyl(.36,.36,.74,0,0,0,"#fdf6d8",ce,{seg:14}),n.cyl(.3,.36,.1,0,.7,0,"#fdf6d8",ce,{seg:14}),n.cyl(.33,.33,.17,0,.8,0,"#2f74c4",ce,{seg:14}),n.geo(new xt(.367,.367,.36,14,1,!0),"#ffd02e",w,0,.36,0),n.geo(new xt(.37,.37,.07,14,1,!0),"#d9352b",w,0,.36,0)};kn.croissant=n=>{for(let e=-4;e<=4;e++){let t=e*.3;n.blob(.3-Math.abs(e)*.042,Math.sin(t)*.62,.34+Math.abs(e)*0,.5-Math.cos(t)*.62,e%2?"#d98d35":"#eaa94e",w,{d:1,sy:.95})}};kn.bretzel=n=>{let e="#a5581f";n.torus(.27,.1,-.25,.72,0,e,ce,{seg2:16}),n.torus(.27,.1,.25,.72,0,e,ce,{seg2:16}),n.torus(.44,.1,0,.5,0,e,ce,{seg2:14,arc:Math.PI,rz:Math.PI});for(let t=0;t<7;t++)n.box(.05,.05,.05,-.42+t*.14,.52+t%3*.2,.1,"#ffffff",w)};kn.jerrycan=n=>{n.rbox(.75,.95,.34,0,0,0,"#3f9a5d",ce,.07),n.box(.62,.05,.36,0,.45,0,"#2f7a48",w,{rz:.8}),n.box(.62,.05,.36,0,.45,0,"#2f7a48",w,{rz:-.8}),n.box(.42,.07,.1,-.05,1.03,0,"#2f7a48",w),n.cyl(.09,.09,.18,.27,.92,0,"#ffd02e",ce)};kn.stroopwafel=n=>{n.geo(new xt(.52,.52,.1,18),"#c98638",w,0,.5,.06,{rx:Math.PI/2}),n.geo(new xt(.5,.5,.06,18),"#7a3f12",ce,0,.5,0,{rx:Math.PI/2}),n.geo(new xt(.52,.52,.1,18),"#dba04e",w,0,.5,-.06,{rx:Math.PI/2});for(let e=-2;e<=2;e++){let t=Math.sqrt(.25-(e*.18)**2)*2;n.box(.035,t,.02,e*.18,.5-t/2,.12,"#a5642c",w),n.box(t,.035,.02,0,.5+e*.18,.12,"#a5642c",w)}};kn.finchantier=n=>{n.box(.1,1,.1,0,0,0,"#c9ced6",ke),n.geo(new xt(.62,.62,.08,20),"#f4f4f0",ve,0,1.4,0,{rx:Math.PI/2}),n.torus(.6,.07,0,1.4,0,"#5b616b",w,{seg2:20});for(let e=0;e<4;e++)n.box(.05,1,.03,-.15+e*.1,.9,.06,"#23262d",w,{rz:-.75})};var hn={};hn.tree=n=>{n.cyl(.2,.14,1.9,0,0,0,"#6b4a30",w,{seg:7});let e=["#4f9443","#5fa94e","#6fbb59"];[[0,3.1,0,1.5],[-.85,2.5,.3,1.05],[.9,2.6,.2,1.1],[.15,2.5,.9,1],[0,4,-.1,1]].forEach((t,i)=>n.blob(t[3],t[0],t[1],t[2],e[i%3],w,{d:1}))};hn.poplar=n=>{n.cyl(.16,.1,1.4,0,0,0,"#6b4a30",w,{seg:6}),n.blob(1,0,4.4,0,"#578f3e",w,{d:2,sx:.85,sy:3.5,sz:.85}),n.blob(.8,.15,3.4,.2,"#69a54a",w,{sy:2.3,sx:.9})};hn.fir=n=>{n.cyl(.2,.14,1,0,0,0,"#5a3f2a",w,{seg:6});for(let e=0;e<4;e++)n.geo(new un(1.55-e*.32,2-e*.16,8),e%2?"#2f6a42":"#38784b",w,0,1.7+e*1.12,0,{ry:e*.5})};hn.bush=n=>{n.blob(.7,0,.42,0,"#5a9a45",w,{d:1,sy:.8}),n.blob(.5,.6,.34,.1,"#6cae52",w,{sy:.85}),n.blob(.45,-.55,.3,.15,"#4f8c3e",w,{sy:.9})};hn.house=n=>{n.box(6.4,4.6,5.6,0,0,0,It,ce);for(let e=0;e<5;e++)for(let t of[-1,1])n.box(.3,.62,5.6-e*1.12,t*3.05,4.6+e*.62,0,It,ce);n.geo(bS(6.1,2.9,5.7),"#5a5f6b",w,0,4.6,0),n.box(.7,1.5,.7,1.7,6.4,.8,"#a34a34",w),n.box(.8,.12,.8,1.7,7.9,.8,"#c9ced6",w);for(let e of[-1,1])for(let t of[1,3])for(let i of[-1.9,1.9])n.box(1.05,1.2,.08,i,t,e*2.82,"#f4f1e8",w),n.box(.85,1,.1,i,t+.1,e*2.83,"#ffdf9a",ve);n.box(1.1,2.1,.1,0,0,2.83,"#2f5f4a",w),n.box(.1,1.4,1.2,-3.22,2.7,0,"#f4f1e8",w),n.box(.12,1.2,1,-3.23,2.8,0,"#ffdf9a",ve),n.box(6.5,.25,5.7,0,0,0,"#8d8a86",w)};function bS(n,e,t){let i=new Pn;i.moveTo(-t/2,0),i.lineTo(t/2,0),i.lineTo(0,e),i.closePath();let s=new us(i,{depth:n,bevelEnabled:!1});return s.translate(0,0,-n/2),s.rotateY(Math.PI/2),s}hn.tower=n=>{n.box(1,1,1,0,0,0,"#c6ccd8",w);let e=9;for(let t=0;t<e;t++)for(let i=0;i<5;i++){let s=(i*7+t*5)%4===0;n.box(.13,.062,1.012,-.38+i*.19,.05+t*.105,0,s?"#ffdf9a":"#5b7391",s?ve:Dt),n.box(1.012,.062,.13,0,.05+t*.105,-.38+i*.19,(i*3+t)%4===0?"#ffdf9a":"#5b7391",(i*3+t)%4===0?ve:Dt)}};hn.frit=n=>{n.rbox(4.6,2.6,2.6,0,.35,0,"#d9352b",ce,.08),n.box(4.7,.35,2.7,0,0,0,"#6a6f7a",w);for(let t of[1.32]){n.box(3.4,1.1,.06,0,1.45,t,"#ffe9b0",ve),n.box(3.6,.1,.5,0,1.4,t+.2,"#f4f1e8",w);for(let i=0;i<9;i++)n.box(.42,.05,1,-1.7+i*.42,2.75,t+.4,i%2?"#f7f3ea":"#ffd02e",w,{rx:.42});n.rbox(.3,.5,.25,-.6,1.5,t-.1,"#f4f4f0",w,.05),n.ball(.17,-.6,2.15,t-.08,"#e7b48f",w),n.box(.3,.12,.3,-.6,2.27,t-.08,"#ffffff",w)}let e=new ps;kn.frite(e),Xr(n,e,0,2.95,0,0,0,1.7)};hn.cow=n=>{n.rbox(2,1.05,.85,0,.75,0,"#f4f4f2",w,.26),n.blob(.45,.85,1.35,0,"#e4e8ee",w,{d:1}),n.blob(.36,-.4,1.45,.28,"#9aa7ba",w,{sy:.6}),n.blob(.3,.35,1.2,.4,"#8593aa",w,{sz:.3}),n.rbox(.62,.42,.4,-1.3,1.3,0,"#f4f4f2",w,.12),n.box(.18,.28,.36,-1.64,1.33,0,"#e9a5a0",w);for(let e of[-1,1]){for(let t of[-.72,.72])n.box(.2,.8,.2,t,0,e*.27,"#d9dde3",w);n.box(.1,.1,.26,-1.1,1.62,e*.3,"#9aa7ba",w)}n.box(.06,.7,.06,1.03,.8,0,"#9aa7ba",w)};hn.hay=n=>{n.geo(new xt(.85,.85,1.3,14),"#dfb547",w,0,.85,0,{rz:Math.PI/2});for(let e of[-1,1])for(let t=1;t<4;t++)n.torus(.2*t+.06,.03,e*.66,.85,0,"#b88c2c",w,{ry:Math.PI/2,seg:4,seg2:12})};hn.pylon=n=>{let e="#aab2bd";for(let t of[-1,1])for(let i of[-1,1])sn(n,t*1.7,0,i*1.7,t*.35,17,i*.35,.18,e,ke);for(let t=0;t<5;t++){let i=2.5+t*3,s=1.7-i/17*1.35;n.box(s*2,.14,.14,0,i,s,e,ke),n.box(s*2,.14,.14,0,i,-s,e,ke)}n.box(.6,5,.6,0,17,0,e,ke);for(let t of[14.5,18,21.4])n.box(9-(t-14)*.4,.22,.3,0,t,0,e,ke)};hn.turbine=n=>{n.cyl(.75,.4,26,0,0,0,"#f2f4f6",w,{seg:10}),n.rbox(1.2,1.2,3,0,25.7,-.4,"#f2f4f6",w,.3)};hn.blades=n=>{for(let e=0;e<3;e++){let t=e*Math.PI*2/3;n.geo(new xt(.08,.55,11,5),"#f7f9fa",w,-Math.sin(t)*5.7,Math.cos(t)*5.7,0,{rz:t,sz:.28})}n.ball(.7,0,0,.1,"#e3e6ea",w)};hn.windmill=n=>{n.cyl(2.5,1.7,7.4,0,0,0,"#b0603e",w,{seg:10}),n.cyl(2.9,2.9,.25,0,2.6,0,"#e8e2d2",w,{seg:10}),n.blob(1.85,0,7.6,0,"#4a4440",w,{d:1,sy:.85}),n.box(1,2,.2,0,0,2.35,"#e8e2d2",w);for(let e of[-1,1])n.box(.6,.8,.2,e*.8,4.4,1.95,"#ffdf9a",ve)};hn.sails=n=>{for(let e=0;e<4;e++){let t=e*Math.PI/2+.3,i=Math.cos(t),s=Math.sin(t);n.geo(new ti(.18,6.4,.12),"#6b5338",w,-s*3.2,i*3.2,0,{rz:t}),n.geo(new ti(1.15,5,.06),"#f4efe2",w,-s*3.6+i*.62,i*3.6+s*.62,0,{rz:t})}};hn.lamp=n=>{n.cyl(.14,.09,9.6,0,0,0,"#9aa3ae",ke,{seg:8});for(let e of[-1,1])sn(n,0,9.4,0,e*2.4,10.1,0,.1,"#9aa3ae",ke),n.rbox(.9,.14,.34,e*2.6,10.02,0,"#8d949e",ke,.05),n.box(.7,.05,.26,e*2.6,9.98,0,"#ffd9a0",ve)};hn.post=n=>{n.box(.1,.78,.12,0,0,0,"#a4abb5",ke),n.box(.05,.09,.1,-.06,.5,.03,Ds,ve)};hn.km=n=>{n.box(.12,.95,.16,0,0,0,"#f4f4f0",w),n.box(.13,.16,.17,0,.66,0,"#e03a26",ve)};hn.aire=n=>{n.box(9,.06,7,0,0,0,"#a5a39d",w),n.box(2.2,.1,.9,0,.74,0,"#a5763d",w);for(let t of[-1,1])n.box(2.2,.09,.35,0,.42,t*.85,"#a5763d",w),n.box(.12,.72,.7,t*.85,0,0,"#7a5530",w);n.box(.14,.5,.35,-.12,0,.55,"#3a4a6a",w),n.rbox(.42,.56,.28,-.02,.5,.85,"#6a7f8f",w,.08),n.ball(.16,-.02,1.22,.82,"#e7b48f",w),n.ball(.17,-.02,1.28,.86,"#7a4a26",w,{sy:.7}),n.cyl(.045,.045,.16,.26,1.02,.55,"#e8413a",ce),n.rbox(.6,1,.5,3.4,0,1.6,"#3f7f55",w,.06),n.box(.12,2.8,.12,-3.6,0,2.8,"#c9ced6",ke),n.box(1.2,1.2,.08,-3.6,2.4,2.8,"#2f6fd0",w),n.box(.12,.7,.02,-3.75,2.65,2.86,"#ffffff",ve),n.box(.5,.1,.02,-3.55,2.95,2.86,"#ffffff",ve);let e=new ps;hn.tree(e),Xr(n,e,3,0,-2.4,0,0,1.1)};hn.bale=hn.hay;var Kt={},wp=(n,e,t=.8)=>{for(let i of[-1,1])n.box(.2,t,.24,i*.14,0,0,e,w)};Kt.manneken=n=>{n.cyl(.7,.6,.9,0,0,0,"#b9b3a6",w);let e=.9;for(let t of[-1,1])n.box(.18,.7,.2,t*.13,e,0,"#c9a052",ke);n.rbox(.5,.62,.34,0,e+.66,0,"#c22f3a",ce,.1),n.ball(.26,0,e+1.52,0,"#c9a052",ke),n.ball(.28,0,e+1.6,-.04,"#a37c36",ke,{sy:.8}),n.box(.5,.06,.4,0,e+.7,0,"#ffd02e",ce),n.box(.12,.5,.12,.32,e+.75,.05,"#c22f3a",ce,{rz:.5}),n.box(.12,.5,.12,-.32,e+.75,.05,"#c22f3a",ce,{rz:-.5}),n.geo(new un(.26,.3,8),"#c22f3a",ce,0,e+1.95,0)};Kt.gilles=n=>{wp(n,"#e8b53a",.7),n.blob(.52,0,1.15,0,"#f2c23a",w,{d:1,sy:1.05});for(let e=0;e<7;e++)n.box(.12,.16,.03,Math.sin(e*2.1)*.32,.85+e%4*.2,.46,e%3===0?"#1d2027":e%3===1?"#d9352b":"#f7f3ea",w,{rz:e});n.cyl(.5,.3,.1,0,1.6,0,"#f7f3ea",w),n.ball(.22,0,1.85,0,"#f0c9a4",w),n.box(.3,.05,.02,0,1.88,.21,"#2f7a48",w),n.box(.2,.03,.02,0,1.77,.21,"#c27a2a",w),n.cyl(.26,.3,.24,0,1.98,0,"#f7f3ea",w);for(let e=0;e<9;e++){let t=e/9*Math.PI*2;n.blob(.28,Math.cos(t)*.4,2.62+e%2*.12,Math.sin(t)*.3,e%2?"#ffffff":"#f3efe6",w,{sy:1.7})}n.blob(.36,0,2.95,0,"#ffffff",w,{sy:1.3}),n.box(.12,.5,.12,.55,1,.1,"#f2c23a",w,{rz:.8}),n.ball(.13,.8,1.02,.15,"#ff8a1f",ce),n.box(.12,.5,.12,-.55,1,.1,"#f2c23a",w,{rz:-.8}),n.cyl(.17,.2,.3,-.78,.85,.1,"#b5763d",w)};Kt.giants=n=>{for(let[e,t,i,s]of[[-.75,"#2f5fae","#ffd02e",1],[.75,"#a02f4a","#f4f1e8",.92]]){n.geo(new xt(.42,.68,1.9*s,10),t,w,e,.95*s,0),n.box(1.2,.14,.06,e,.5,.58,i,w),n.rbox(.95,.75,.5,e,1.85*s,0,t,w,.14),n.box(.7,.12,.52,e,2.1*s,0,i,w),n.ball(.36,e,3*s,0,"#eab892",w,{sy:1.1});for(let r of[-1,1])n.ball(.05,e+r*.13,3.06*s,.32,"#14161a",w),n.box(.18,.8,.18,e+r*.52,1.75*s,.1,t,w,{rz:r*.25});n.box(.18,.04,.03,e,2.86*s,.33,"#a5342f",w)}n.cyl(.3,.36,.36,-.75,3.28,0,"#c9ced6",ke),n.geo(new un(.12,.4,6),"#d9352b",w,-.75,3.82,0),n.blob(.4,.75,2.98,-.1,"#7a4a26",w,{sy:1.05}),n.ball(.36,.75,2.79,.05,"#eab892",w,{sy:1.05}),n.torus(.3,.05,.75,3.08,0,"#ffd02e",ke,{rx:Math.PI/2})};Kt.dragon=n=>{let e="#3f8f45",t="#5bb25a";for(let i=0;i<7;i++)n.blob(.75-Math.abs(i-3)*.09,-2.4+i*.82,1.05+Math.sin(i*.9)*.14,0,i%2?e:t,w,{d:1});for(let i=0;i<6;i++)n.geo(new un(.2,.5,4),"#d9352b",w,-2+i*.8,1.95,0);n.blob(.6,3.3,1.7,0,t,w,{sx:1.25}),n.rbox(.9,.28,.6,4,1.5,0,e,w,.1),n.rbox(.8,.16,.5,3.95,1.24,0,"#d9352b",w,.06);for(let i of[-1,1]){n.ball(.16,3.5,2.1,i*.32,"#ffffff",w),n.ball(.08,3.62,2.13,i*.38,"#14161a",w),n.geo(new un(.1,.4,5),"#ffd02e",w,3.1,2.3,i*.25);for(let s=0;s<3;s++)n.box(.22,.8,.24,-1.6+s*1.5,0,i*.35,"#f4f4f0",w)}sn(n,-2.9,1.1,0,-6.2,2.2,0,.3,e,w),n.blob(.3,-6.3,2.25,0,"#e8d28a",w,{sx:1.6})};Kt.tchantches=n=>{wp(n,"#6a6f7a",.8);for(let e of[-1,1])for(let t=0;t<2;t++)n.box(.05,.8,.25,e*.14+(t-.5)*.1,0,0,"#d9dde3",w);n.rbox(.72,.85,.42,0,.78,0,"#2f5fae",w,.12),n.box(.5,.24,.44,0,1.42,.01,"#d9352b",w);for(let e=0;e<4;e++)n.ball(.03,-.15+e*.1,1.52,.235,"#ffffff",w);n.ball(.33,0,1.98,0,"#eab892",w),n.blob(.12,0,1.94,.36,"#d9423f",w);for(let e of[-1,1])n.ball(.045,e*.13,2.04,.29,"#14161a",w),n.box(.16,.7,.16,e*.45,.8,0,"#2f5fae",w,{rz:e*.35});n.cyl(.34,.3,.26,0,2.18,0,"#1b1d22",w),n.cyl(.36,.36,.05,0,2.18,.06,"#1b1d22",w),n.box(.03,1.4,.03,0,2.4,0,"#c9ced6",ke)};Kt.moussis=n=>{n.geo(new un(.72,2,12),"#ffffff",w,0,1,0),n.rbox(.75,.7,.45,0,1,0,"#ffffff",w,.16),n.ball(.3,0,1.95,0,"#ffffff",w),n.ball(.24,0,1.94,.1,"#f0c9a4",w),n.geo(new un(.085,.85,8),"#e0322a",ce,0,1.94,.7,{rx:Math.PI/2});for(let e of[-1,1])n.ball(.045,e*.1,2.02,.32,"#14161a",w),n.box(.2,.75,.2,e*.52,1.05,.05,"#ffffff",w,{rz:e*.9});n.ball(.36,0,2.02,-.1,"#ffffff",w),n.torus(.27,.07,0,1.96,.13,"#ffffff",w),n.blob(.2,.95,1.75,.05,"#d9dde3",w,{sy:1.4})};Kt.stilts=n=>{for(let[e,t,i]of[[-.6,"#ffd02e","#1d2027"],[.65,"#d9352b","#f7f3ea"]]){for(let s of[-1,1])n.box(.09,2.1,.09,e+s*.16,0,0,"#c8955a",w),n.box(.16,.7,.18,e+s*.13,1.5,0,"#f7f3ea",w);n.rbox(.5,.62,.3,e,2.15,0,t,w,.08),n.box(.51,.12,.31,e,2.3,0,i,w),n.ball(.18,e,2.96,0,"#eab892",w),n.cyl(.2,.2,.1,e,3.04,0,i,w),n.box(.13,.55,.13,e-.33,2.3,.06,t,w,{rz:-.7}),n.box(.13,.55,.13,e+.33,2.3,.06,t,w,{rz:.7})}};Kt.brabo=n=>{n.blob(.9,0,.3,0,"#8a8f86",w,{sy:.7});let e="#4f8f80";for(let t of[-1,1])n.box(.2,.85,.24,t*.18,.85,t*.08,e,ce,{rz:t*.12});n.rbox(.52,.7,.32,0,1.62,0,e,ce,.1),n.ball(.21,0,2.52,0,e,ce),n.box(.14,.7,.14,.42,2.05,-.05,e,ce,{rz:-.9}),n.box(.14,.6,.14,-.38,1.8,0,e,ce,{rz:-.8}),n.rbox(.34,.16,.34,.85,2.7,-.05,"#d9a14a",ce,.05);for(let t=0;t<4;t++)n.box(.06,.28,.08,.72+t*.09,2.84,-.05,"#d9a14a",ce);n.geo(new un(.23,.2,8),e,ce,0,2.74,0)};Kt.fan=n=>{wp(n,"#2b3a55",.75),n.rbox(.46,.62,.28,0,.74,0,It,ce,.08),n.ball(.17,0,1.55,0,"#eab892",w),n.ball(.18,0,1.6,-.03,"#5b3a22",w,{sy:.85});for(let e of[-1,1])n.box(.12,.55,.12,e*.32,1.2,0,It,ce,{rz:-e*.5})};var Wr="#f3b51c";Kt.boss=n=>{for(let e of[-1,1]){n.rbox(1.15,1.5,7.2,e*2.45,0,-3.8,"#22252c",w,.3);for(let t=0;t<6;t++)n.geo(new xt(.52,.52,.16,12),"#7d8590",ke,e*3.05,.75,-1-t*1.12,{rz:Math.PI/2});for(let t=0;t<12;t++)n.box(1.18,.1,.3,e*2.45,1.48,-.6-t*.58,"#363b45",w)}n.rbox(5.4,1.7,5.4,0,1.55,-3.7,Wr,ce,.2),n.rbox(4.2,1.6,3.6,0,3.2,-4,Wr,ce,.2);for(let e=0;e<12;e++)n.box(.44,.5,.05,-2.42+e*.44,1.75,-.96,e%2?"#1d2027":"#f7f7f4",w,{rz:0});n.rbox(2.4,1.3,2,-.7,4.7,-3.6,"#23262d",Dt,.15),n.rbox(2.7,.22,2.3,-.7,6,-3.6,Wr,ce,.08);for(let e of[-1,1])n.geo(new xt(.5,.5,.2,16),"#23262d",w,e*1.15,3.85,-2.2,{rx:Math.PI/2}),n.box(1.15,.24,.24,e*1.15,4.28,-2.12,"#23262d",w,{rz:e*.38});n.rbox(3,.62,.12,0,2.55,-.98,"#23262d",w,.05);for(let e=0;e<7;e++)n.geo(new un(.17,.36,4),"#f4f4f0",w,-1.2+e*.4,2.98,-.92,{rx:Math.PI,ry:Math.PI/4});for(let e=0;e<6;e++)n.geo(new un(.17,.34,4),"#f4f4f0",w,-1+e*.4,2.72,-.92,{ry:Math.PI/4});for(let e of[-1,1])n.cyl(.2,.2,1.7,e*1.7,4.7,-5.3,"#4a505c",ke),n.rbox(.5,.42,.5,e*2.2,3.3,-1.6,Ds,ve,.12)};Kt.bosseye=n=>{n.geo(new xt(.42,.42,.1,16),It,ve,0,0,0,{rx:Math.PI/2})};Kt.bossarm=n=>{n.ball(.55,0,0,0,"#5b616b",ke),sn(n,0,0,0,0,2.6,-1.6,.85,Wr,ce),sn(n,.2,0,0,.2,2.6,-1.6,.85,Wr,ce),sn(n,-.2,0,0,-.2,2.6,-1.6,.85,Wr,ce),n.ball(.45,0,2.6,-1.6,"#5b616b",ke);for(let e of[-.14,0,.14])sn(n,e,2.6,-1.6,e,.9,1.4,.6,Wr,ce);n.rbox(1.5,.9,.8,0,.1,1.5,"#5b616b",ke,.12);for(let e=0;e<5;e++)n.geo(new un(.12,.4,4),"#c9ced6",ke,-.6+e*.3,-.05,1.75,{rx:Math.PI})};Kt.guyset=n=>{n.box(11,.08,6.4,0,-.06,-.4,"#a9a69e",w),n.box(2.3,.09,.84,0,.72,.12,"#b07f45",w);for(let t=0;t<4;t++)n.box(2.3,.012,.015,0,.808,-.2+t*.21,"#7a5530",w);for(let t of[-.66,.9])n.box(2.3,.08,.34,0,.4,t,"#b07f45",w);for(let t of[-.85,.85])sn(n,t,0,-.66,t,.72,.1,.12,"#7a5530",w),sn(n,t,0,.9,t,.72,.14,.12,"#7a5530",w),n.box(.1,.08,1.7,t,.34,.12,"#7a5530",w);n.rbox(.62,1.05,.55,2.5,0,-.9,"#3f7f55",w,.07),n.box(.4,.12,.03,2.5,.72,-.61,"#14161a",w),n.box(.09,2.9,.09,-2.5,0,-1.4,"#c9ced6",ke),n.rbox(.95,.95,.07,-2.5,2.25,-1.36,"#0b53b0",w,.03),n.box(.12,.58,.02,-2.62,2.43,-1.31,"#ffffff",ve),n.torus(.13,.05,-2.5,2.86,-1.31,"#ffffff",ve,{seg2:16});let e=new ps;kn.frite(e),Xr(n,e,.55,.8,.14,.4,0,.34),n.cyl(.045,.045,.15,-.62,.81,.02,"#c8102e",ce,{rz:1.5})};Kt.guybody=n=>{for(let e of[-1,1])sn(n,e*.13,.53,-.05,e*.15,.53,.4,.19,"#2e4f9a",w),n.rbox(.17,.2,.5,e*.14,.43,.17,"#2e4f9a",w,.05),n.rbox(.15,.5,.17,e*.15,.03,.4,"#2e4f9a",w,.05),n.box(.02,.5,.03,e*.23,.03,.4,"#ffffff",w),n.rbox(.15,.11,.3,e*.15,-.02,.46,"#f2f2ee",w,.04);n.blob(.3,0,.76,.04,"#f7f5ee",w,{d:2,sy:1.05,sz:.95}),n.rbox(.5,.42,.28,0,.82,-.02,"#f7f5ee",w,.1),n.ball(.1,0,1.2,0,"#e9b98f",w);for(let e of[-1,1])n.ball(.1,e*.27,1.14,-.01,"#e9b98f",w)};Kt.guyhead=n=>{n.ball(.185,0,.17,.02,"#e9b98f",w,{seg:14,seg2:10}),n.ball(.2,0,.22,-.03,"#3b2a20",w,{sy:.78}),n.ball(.05,0,.15,.2,"#e2a27a",w),n.rbox(.2,.05,.06,0,.075,.18,"#3b2a20",w,.02);for(let e of[-1,1])n.ball(.024,e*.07,.2,.185,"#14161a",w),n.box(.075,.018,.03,e*.07,.245,.185,"#3b2a20",w,{rz:e*-.15}),n.ball(.045,e*.185,.16,0,"#e2a27a",w)};Kt.baraki=n=>{for(let e of[-1,1])n.geo(new xt(.145,.1,.74,10),"#2e4f9a",w,e*.135,.47,0),n.torus(.095,.03,e*.135,.13,0,"#27437f",w,{rx:Math.PI/2}),n.box(.02,.6,.05,e*.262,.18,0,"#ffffff",w,{rz:e*-.06}),n.rbox(.14,.12,.2,e*.15,.05,.02,"#f7f7f4",w,.04),n.rbox(.17,.06,.36,e*.15,0,.06,"#1d2027",w,.025),n.rbox(.18,.05,.12,e*.15,.09,.1,"#e8413a",w,.02);n.rbox(.42,.22,.29,0,.7,0,"#2e4f9a",w,.08),n.blob(.24,0,.93,.1,"#e9b98f",w,{d:2}),n.blob(.31,0,1.04,.06,"#f7f5ee",w,{d:2,sy:.86,sz:.95}),n.rbox(.5,.4,.28,0,1,-.02,"#f7f5ee",w,.1),n.ball(.1,0,1.4,0,"#e9b98f",w);for(let e=0;e<9;e++)n.geo(new Fr(.15,.058,6,4,Math.PI*2/9+.06),["#1d2027","#ffd02e","#d9282e"][e%3],w,0,1.4,.01,{rx:-Math.PI/2+.12,rz:e*Math.PI*2/9});["#1d2027","#ffd02e","#d9282e","#1d2027"].forEach((e,t)=>n.rbox(.14,.115,.05,.1,1.24-t*.11,.2+(t<2?.06+t*.05:.1),e,w,.02,{rx:-.12}));for(let e of[-1,1])n.ball(.1,e*.27,1.33,-.01,"#e9b98f",w)};Kt.canon=n=>{n.cyl(.42,.34,.14,0,0,0,"#2a2f38",ke,{seg:16});for(let t of[-1,1])n.rbox(.1,.5,.42,t*.3,.1,0,"#c8102e",ce,.04);let e=-Math.PI/2+.16;n.geo(new xt(.21,.28,1.5,16,1,!0),"#c98a2b",ke,0,.56,-.5,{rx:e}),n.ball(.28,0,.45,.24,"#c98a2b",ke),n.geo(new xt(.17,.17,.06,14),"#14161a",w,0,.67,-1.16,{rx:e});for(let[t,i,s]of[[-1.2,.68,.22],[-.6,.58,.25],[0,.48,.28]])n.geo(new Fr(s,.045,6,18),"#f1c55a",ke,0,i,t,{rx:.16});n.cyl(.03,.03,.22,0,.68,.26,"#efe7d3",w),n.rbox(.5,.34,.34,0,.1,.5,"#f4e6c4",ce,.06);for(let t=0;t<5;t++)n.rbox(.13,.13,.2,-.16+t%3*.16,.4+(t>2?.1:0),.44+t%2*.12,t%2?"#b8722a":"#f7f0dc",ce,.04,{ry:t})};Kt.babelutte=n=>{n.rbox(.42,.42,.66,0,-.21,0,"#c07a2e",Dt,.13),n.rbox(.45,.45,.34,0,-.225,0,"#fbf4df",ce,.14),n.rbox(.46,.46,.08,0,-.23,0,"#2f74c4",ce,.03);for(let e of[-1,1])n.geo(new un(.3,.42,8,1,!0),"#fbf4df",ce,0,0,e*.5,{rx:e>0?-Math.PI/2:Math.PI/2})};Kt.splat=n=>{n.blob(.42,0,0,0,"#b86f22",Dt,{d:2,sz:.35}),n.blob(.26,-.06,.08,.08,"#dc9a45",Dt,{d:2,sz:.35});for(let e=0;e<6;e++){let t=e*1.05+.3,i=.42+e%3*.09;n.blob(.13+e%2*.05,Math.cos(t)*i,Math.sin(t)*i,0,"#b86f22",Dt,{sz:.4})}for(let e of[-.2,.05,.24])n.rbox(.09,.5+e,.07,e,-.75-e*.5,0,"#b86f22",Dt,.03)};Kt.trace=n=>n.quad(.21,1,0,0,-.5,"#212228",w,{rx:-Math.PI/2});Kt.portiere=n=>{n.rbox(.07,.56,.98,0,.34,.5,It,ce,.03),n.box(.05,.44,.06,0,.9,.06,It,ce,{rx:.35}),n.box(.05,.5,.06,0,.88,.94,It,ce),n.box(.05,.06,.8,0,1.36,.56,It,ce),n.box(.02,.42,.8,0,.92,.5,$n,Dt),n.box(.05,.04,.16,-.05,.78,.8,vi,ke)};Kt.barakihead=n=>{n.ball(.185,0,.17,.02,"#e9b98f",w,{seg:14,seg2:10}),n.ball(.17,0,.11,.045,"#c9a288",w,{seg:12,seg2:8,sy:.75}),n.ball(.062,0,.15,.215,"#e08d6c",w);for(let e of[-1,1])n.ball(.045,e*.075,.215,.16,"#ffffff",w),n.ball(.02,e*.068,.212,.2,"#14161a",w),n.box(.085,.022,.03,e*.08,.272,.175,"#3b2a20",w,{rz:e*-.32}),n.ball(.048,e*.185,.16,0,"#e2a27a",w),n.ball(.07,e*.15,.17,-.09,"#3b2a20",w);n.geo(new Na(.085,14,Math.PI,Math.PI),"#5b1f1a",w,0,.105,.213,{rx:.25}),n.box(.145,.026,.012,0,.092,.216,"#ffffff",w,{rx:.25}),n.geo(new Ps(.205,14,8,0,Math.PI*2,0,Math.PI*.5),"#262a32",w,0,.235,0,{sy:1.02}),n.torus(.195,.036,0,.25,0,"#343a45",w,{rx:Math.PI/2,seg2:18})};Kt.limb=n=>n.geo(new xt(.052,.064,1,9),"#e9b98f",w,0,.5,0);Kt.can=n=>{n.cyl(.062,.062,.2,0,0,0,"#c8102e",ce,{seg:14}),n.geo(new xt(.063,.063,.07,14,1,!0),"#ffffff",ce,0,.1,0);for(let e of[0,.195])n.cyl(.058,.058,.012,0,e,0,"#d4a531",ke,{seg:14})};var Tp={...$t,...xn,...kn,...hn,...Kt},_p={};function Ap(n){if(!_p[n]){let e=new ps;Tp[n](e),_p[n]=e.build()}return _p[n]}var Rp={gaufre:1,speculoos:1.15,praline:.6,croissant:-.1},f1={cub:1,frite:.95,gaufre:.95,roadstar:.95,praline:1,speculoos:.95,pistolet:1,mayo:1.15,graisse:1,croissant:1,bretzel:1,jerrycan:1,stroopwafel:1.15,finchantier:1};var Yh=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t},ms=(n,e)=>{let t=parseInt(n.slice(1),16);return`rgba(${t>>16},${t>>8&255},${t&255},${e})`},$h=1,si=()=>($h=$h*16807%2147483647)/2147483647,qi=4096,Pl=768,jh=.84;function d1(n,e){n=n||Yh(qi,Pl);let t=n.getContext("2d"),i=bs[e],s=Pl*jh;$h=7;let r=t.createLinearGradient(0,0,0,s);if(i.g.forEach((o,c)=>r.addColorStop([.12,.5,.82,1][c],o)),t.fillStyle=r,t.fillRect(0,0,qi,s+1),t.fillStyle=i.haze,t.fillRect(0,s,qi,Pl-s),i.stars)for(let o=0;o<900;o++){t.fillStyle=`rgba(255,255,255,${.25+si()*.75})`;let c=si()<.06?1.6:.8;t.fillRect(si()*qi,Math.pow(si(),1.3)*s*.92,c,c)}if(i.sun){let o=qi*(.5+(i.sun.x-.5)*.13),c=s*(.36+i.sun.y*.62),u=i.sun.r*.9,f=t.createRadialGradient(o,c,u*.6,o,c,u*11);if(f.addColorStop(0,ms(i.sun.h,.85)),f.addColorStop(.25,ms(i.sun.h,.35)),f.addColorStop(1,ms(i.sun.h,0)),t.fillStyle=f,t.fillRect(o-u*11,0,u*22,s),t.fillStyle=i.sun.c,t.beginPath(),t.arc(o,c,u,0,7),t.fill(),i.sun.moon){t.fillStyle="rgba(150,160,190,.35)";for(let[p,d,h]of[[-.3,-.2,.22],[.25,.1,.16],[-.05,.4,.13]])t.beginPath(),t.arc(o+p*u,c+d*u,h*u,0,7),t.fill()}}let a=i.rain?70:i.stars?16:34;for(let o=0;o<a;o++){let c=s*(i.rain?.06+si()*.8:.26+si()*.64),u=(170+si()*330)*(.34+(1-c/s)*.95)*(i.rain?1.7:1),f=si()*qi,p=si()*1e6|0;for(let d of[0,-qi,qi])vS(t,f+d,c,u,i.cloud,p,i.rain||i.stars?.55:.95)}return n}var Ya;function vS(n,e,t,i,s,r,a){if(e<-i||e>qi+i)return;let o=r+11,c=()=>(o=(o*16807+7)%2147483647)/2147483647,u=i*.2,f=Math.ceil(i*1.5),p=Math.ceil(u*3.6);Ya=Ya||Yh(8,8),Ya.width=f,Ya.height=p;let d=Ya.getContext("2d"),h=f/2,x=p*.72,y=(v,T,b,M,E)=>{let C=d.createRadialGradient(v,T,b*.35,v,T,b);C.addColorStop(0,ms(M,E)),C.addColorStop(.6,ms(M,E*.8)),C.addColorStop(1,ms(M,0)),d.fillStyle=C,d.beginPath(),d.ellipse(v,T,b*1.25,b,0,0,7),d.fill()},g=[];for(let v=0;v<30;v++){let T=c()*2-1,b=1-T*T;g.push([h+T*i*.5,x-b*u*(.1+c()*1.15),u*(.22+b*.46)*(.7+c()*.6)])}for(let v of g)y(v[0],v[1],v[2],s[0],1);d.globalCompositeOperation="source-atop";let m=d.createLinearGradient(0,x-u*1.1,0,x+u*.35);m.addColorStop(0,ms(s[1],0)),m.addColorStop(1,ms(s[1],1)),d.fillStyle=m,d.fillRect(0,0,f,p);for(let v of g.slice(0,14))y(v[0]-v[2]*.2,v[1]-v[2]*.45,v[2]*.75,s[0],.55);d.globalCompositeOperation="source-over",n.globalAlpha=a,n.drawImage(Ya,e-h,t-x),n.globalAlpha=1}var Xi=4096,Ll=256;function p1(n,e,t){n=n||Yh(Xi,Ll);let i=n.getContext("2d"),s=bs[t],[r,a]=s.sil,o=Ll;i.clearRect(0,0,Xi,Ll),$h=21;let c=s.lights>.4,u={bxl:.35,mons:.5,val:.55,liege:1,ard:1.35,anv:.12}[e],f=(v,T,b,M)=>{i.fillStyle=b,i.beginPath(),i.moveTo(0,o);for(let E=0;E<=Xi;E+=8){let C=E/Xi*Math.PI*2;i.lineTo(E,o-v-T*(.5+.28*Math.sin(C*M+1)+.16*Math.sin(C*(M*2+1)+2)+.08*Math.sin(C*(M*5)+4)))}i.lineTo(Xi,o),i.fill()};f(12,74*u,r,5);let p=(v,T,b)=>{i.fillStyle=T,i.beginPath(),b.forEach((M,E)=>E?i.lineTo(v+M[0],o-M[1]):i.moveTo(v+M[0],o-M[1])),i.closePath(),i.fill()},d=(v,T,b,M,E=0)=>{i.fillStyle=M,i.fillRect(v,o-E-b,T,b)},h=(v,T,b,M)=>{if(c){i.fillStyle="rgba(255,214,140,.8)";for(let E=v+4;E<v+T-4;E+=8)for(let C=b;C<M;C+=9)si()<.4&&i.fillRect(E,o-C,3,4)}},x=(v,T,b,M,E)=>{for(let C=0;C<v;C++){let _=18+si()*34,R=T+si()*(b-T),P=si()*Xi;d(P,_,R,M),E||p(P,M,[[0,R],[_/2,R+10],[_,R]]),h(P,_,12,R-4)}},y=(v,T,b)=>{for(let M=0;M<v;M++){let E=si()*Xi,C=14+si()*18;b?p(E,T,[[-7,0],[0,C*1.7],[7,0]]):(i.fillStyle=T,i.beginPath(),i.ellipse(E,o-C*.6,13,C*.6,0,0,7),i.fill())}},g=(v,T)=>{for(let b of[0,.5])T((v+b)%1*Xi)};if(e==="bxl")x(90,22,58,r),x(26,60,118,a,!0),x(80,14,34,a),g(.235,v=>{d(v,26,118,a),d(v+4,18,128,a),h(v,26,16,116)}),g(.262,v=>{d(v,30,92,a),h(v,30,16,90)}),g(.21,v=>{d(v-46,92,40,a);for(let T of[-30,0,30])i.clearRect(v+T-9,o-30,18,30),i.fillStyle=a;for(let T of[-30,0,30])i.save(),i.globalCompositeOperation="destination-out",i.beginPath(),i.arc(v+T,o-30,9,Math.PI,0),i.fill(),i.restore();d(v-46,92,12,a,40),d(v-12,24,12,a,52),p(v,a,[[-9,62],[-4,74],[4,74],[9,62]])}),g(.29,v=>{d(v-40,80,36,a),d(v-22,44,24,a,36),i.fillStyle=a,i.beginPath(),i.ellipse(v,o-60,19,24,0,Math.PI,0),i.fill(),d(v-2,4,20,a,80)}),g(.18,v=>{d(v-8,16,78,a),p(v,a,[[-9,78],[0,124],[9,78]]),d(v-30,60,26,a)});else if(e==="mons"||e==="val"){for(let v of[.13,.16,.39])g(v,T=>{i.fillStyle=r,i.beginPath(),i.moveTo(T-92,o),i.quadraticCurveTo(T-30,o-62,T,o-82),i.quadraticCurveTo(T+34,o-60,T+96,o),i.fill()});x(60,12,30,a),y(120,a),g(.25,v=>{d(v-12,24,86,a),p(v,a,[[-15,86],[-10,100],[-13,108],[0,136],[13,108],[10,100],[15,86]]);for(let T of[-14,14])p(v+T,a,[[-4,84],[0,104],[4,84]])}),e==="mons"?g(.29,v=>{d(v-40,80,38,a),p(v,a,[[-42,38],[-30,58],[30,58],[42,38]]);for(let T=-3;T<=3;T++)p(v+T*12,a,[[-3,40],[0,66],[3,40]])}):g(.31,v=>{p(v,a,[[-16,0],[-7,74],[7,74],[16,0]]),d(v-14,28,6,a,74),i.strokeStyle=a,i.lineWidth=3,i.beginPath(),i.arc(v,o-86,9,0,7),i.stroke()})}else if(e==="liege")f(6,60,a,7),x(90,16,44,a),x(10,70,96,a,!0),g(.25,v=>{for(let T=0;T<26;T++)d(v-30+T*2.4,3,20+T*3.2,a)}),g(.3,v=>{d(v-9,18,84,a),p(v,a,[[-11,84],[0,118],[11,84]]),d(v+14,40,34,a)}),g(.2,v=>{i.strokeStyle=a,i.lineWidth=4;for(let T=0;T<9;T++)i.beginPath(),i.ellipse(v,o-6,88-T*3,52-T*4,0,Math.PI,0),i.stroke()}),g(.41,v=>{d(v,14,100,a),d(v+22,12,84,a),p(v+60,a,[[-18,0],[-9,60],[9,60],[18,0]])});else if(e==="ard")y(420,a,!0),g(.27,v=>{p(v,a,[[-90,0],[-52,48],[52,48],[90,0]]),d(v-40,80,26,a,46);for(let T of[-40,-8,30])d(v+T-8,17,48,a,46),p(v+T,a,[[-11,94],[0,122],[11,94]]);h(v-38,76,52,78)});else{x(100,12,32,a),y(60,a),g(.24,v=>{d(v-9,18,96,a),p(v,a,[[-9,96],[-5,124],[0,158],[5,124],[9,96]]),d(v-9,80,40,a),p(v+30,a,[[-40,40],[-34,56],[34,56],[40,40]]),d(v+24,8,62,a),h(v-8,16,20,94)});for(let v of[.31,.335,.36,.39])g(v,T=>{i.strokeStyle=a,i.lineWidth=4;let b=(M,E,C,_)=>{i.beginPath(),i.moveTo(T+M,o-E),i.lineTo(T+C,o-_),i.stroke()};b(-12,0,-12,56),b(12,0,12,56),b(-50,56,34,56),b(12,56,6,82),b(6,82,-46,57),b(6,82,32,57)});g(.19,v=>{d(v-24,48,70,a),d(v-14,28,24,a,70),h(v-24,48,14,68)})}let m=i.createLinearGradient(0,o*.45,0,o);return m.addColorStop(0,ms(s.haze,0)),m.addColorStop(1,ms(s.haze,.85)),i.globalCompositeOperation="source-atop",i.fillStyle=m,i.fillRect(0,0,Xi,o),i.globalCompositeOperation="source-over",n}var yS='"Overpass", "Arial Narrow", Arial, sans-serif';function Il(n,e,t,i,s=800){do n.font=`${s} ${i}px ${yS}`,i-=2;while(n.measureText(e).width>t&&i>12);return i+2}function ja(n,e,t,i,s,r){n.beginPath(),n.roundRect(e,t,i,s,r)}function m1(n){let e=Yh(1024,n.kind==="border"?448:288),t=e.getContext("2d"),i=e.width,s=e.height;if(t.textBaseline="middle",n.kind==="vms"){t.fillStyle="#0c0e13",ja(t,0,0,i,s,18),t.fill(),t.strokeStyle="#4b515d",t.lineWidth=10,t.stroke(),t.textAlign="center",t.fillStyle="#ffb52e",t.shadowColor="#ff9a1f",t.shadowBlur=14,n.lines.forEach((a,o)=>{let c=s*(n.lines.length===1?.5:.3+o*.4);Il(t,a,i-110,92,800),t.fillText(a,i/2,c+6)}),t.shadowBlur=0,t.fillStyle="rgba(12,14,19,.34)";for(let a=0;a<i;a+=7)t.fillRect(a,0,2,s);for(let a=0;a<s;a+=7)t.fillRect(0,a,i,2)}else if(n.kind==="border"){t.fillStyle="#0a3fa0",ja(t,0,0,i,s,26),t.fill(),t.strokeStyle="#fff",t.lineWidth=10,ja(t,14,14,i-28,s-28,18),t.stroke(),t.fillStyle="#ffd42a";for(let a=0;a<12;a++){let o=a/12*Math.PI*2,c=i/2+Math.sin(o)*380,u=s/2-Math.cos(o)*158;t.beginPath();for(let f=0;f<10;f++){let p=f/10*Math.PI*2-Math.PI/2,d=f%2?11:26;t.lineTo(c+Math.cos(p)*d,u+Math.sin(p)*d)}t.fill()}t.fillStyle="#fff",t.textAlign="center",Il(t,n.lines[0],620,118,900),t.fillText(n.lines[0],i/2,s/2+8)}else{t.fillStyle=n.green?"#0d7a4a":"#0b53b0",ja(t,0,0,i,s,22),t.fill(),t.strokeStyle="#fff",t.lineWidth=9,ja(t,12,12,i-24,s-24,15),t.stroke(),n.route&&(t.fillStyle=n.ring?"#fff":"#0d8a4c",ja(t,44,42,150,74,12),t.fill(),t.strokeStyle="#fff",t.lineWidth=5,t.stroke(),t.fillStyle=n.ring?"#14161a":"#fff",t.textAlign="center",Il(t,n.route,130,56,900),t.fillText(n.route,119,82)),t.fillStyle="#fff",t.textAlign="left";let a=n.route?224:56,o=n.km?210:50;n.lines.forEach((c,u)=>{Il(t,c,i-a-o,n.lines.length>1?88:108,800),t.fillText(c,a,s*(n.lines.length===1?.52:.3+u*.42))}),n.km&&(t.textAlign="right",Il(t,String(n.km),170,96,800),t.fillText(String(n.km),i-48,s*.53))}let r=new Bi(e);return r.colorSpace=cn,r.anisotropy=4,r}var $i={};$i.gantry=n=>{let e="#8f98a5";for(let t of[-8.6,8.4])n.rbox(.42,8.6,.42,t,0,0,e,ke,.06),n.box(1,.5,1,t,0,0,"#b9b5ac",w);for(let t of[7.5,8.5])for(let i of[-.32,.32])n.box(17.2,.12,.12,-.1,t,i,e,ke);for(let t=0;t<12;t++)n.box(1.72,.08,.08,-7.9+t*1.42,8,.32,e,ke,{rz:t%2?.6:-.6});for(let t of[-6.4,6.2])n.box(.5,.16,.5,t,7.3,.5,"#ffe9b8",ve)};$i.signback=n=>n.rbox(9.6,2.9,.16,0,0,0,"#7d8590",w,.05);$i.bridge=n=>{let e="#b5b0a6",t="#9c968b";for(let i=0;i<15;i++)n.box(6,1.05,6.2,-51+i*6,6.5,0,i%2?e:"#b1aca2",w);for(let i of[-3.1,3.1]){for(let s=0;s<12;s++)n.box(6,.45,.22,-45+s*6,7.5,i,"#c9c4b9",w);for(let s=0;s<48;s++)n.box(.07,.85,.07,-47+s*1.5,7.9,i,"#7d8590",ke);for(let s=0;s<12;s++)n.box(6,.07,.09,-45+s*6,8.72,i,"#7d8590",ke)}for(let i of[-8.7,10.2,-23.2]){for(let s of[-2,2])n.cyl(.5,.5,6.6,i,0,s,t,w,{seg:12});n.box(1.3,.5,5.6,i,6.1,0,t,w)}for(let[i,s]of[[17,1],[-33,-1]]){let r=new Pn;r.moveTo(0,-1),r.lineTo(s*30,-1),r.lineTo(s*30,6.5),r.lineTo(s*9,6.5),r.closePath();let a=new us(r,{depth:7.4,bevelEnabled:!1});a.translate(0,0,-3.7),n.geo(a,"#7fa05c",w,i,0,0)}};$i.tag=n=>{n.box(3.2,.5,.02,2,6.75,3.13,"#ffd02e",w),n.box(3,.1,.03,2,6.95,3.14,"#d9352b",w)};$i.tunnel=n=>{for(let e=0;e<4;e++){let t=-2.5-e*5;for(let i of[-7.9,7.9])n.box(.5,8.2,5,i,0,t,"#cfc8b6",w),n.box(.56,.9,5,i,0,t,"#3f6f9a",w),n.box(.56,.16,5,i,3.4,t,"#f2c23a",ve),n.box(.6,8.2,.22,i,0,t+2.4,"#b3ac9b",w);n.box(16.4,.8,5,0,8.2,t,"#77736d",w);for(let i of[-3.6,3.6])n.box(.42,.12,3,i,8.05,t,"#fff1cf",ve)}for(let e=0;e<2;e++)n.box(1.2,.5,.06,7.62,1.5,-5-e*10,"#1f9a55",ve,{ry:Math.PI/2})};$i.portal=n=>{for(let e of[-9.2,9.2])n.box(3.2,9.6,1.2,e,0,0,"#a59f92",w);n.box(21.6,2.4,1.2,0,8.2,0,"#b5b0a4",w);for(let e=0;e<18;e++)n.box(1.2,.3,.06,-10.2+e*1.2,8.3,.62,e%2?"#1d2027":"#ffd02e",w);for(let e of[-1,1])n.box(26,9,1.2,e*23.7,0,-.4,"#7f9f5e",w)};$i.tollroof=n=>{n.rbox(22,.8,7,-.5,6.4,0,"#f4f4f0",w,.12),n.box(22.1,.36,7.1,-.5,6.5,0,"#2f74c4",ve);for(let e of[-7.6,-3.5,0,3.5,7.4])n.box(.35,6.4,.5,e,0,0,"#c9ced6",ke),Math.abs(e)<7&&(n.rbox(.9,2.4,2.4,e,.2,.2,"#e8e2d2",w,.08),n.box(.94,.9,1.6,e,1.3,.2,"#23303d",Dt)),n.box(1,.22,7,e,0,.8,"#ffd02e",w)};$i.arm=n=>{for(let e=0;e<6;e++)n.box(.5,.14,.08,-1.3+e*.5,1,0,e%2?"#ffffff":"#e03a26",e%2?w:ve)};$i.arrow=n=>{let e=new Pn;e.moveTo(0,-.6),e.lineTo(-.55,.05),e.lineTo(-.2,.05),e.lineTo(-.2,.6),e.lineTo(.2,.6),e.lineTo(.2,.05),e.lineTo(.55,.05),e.closePath(),n.box(1.5,1.5,.1,0,-.75,-.06,"#14161a",w),n.geo(new Gi(e),"#3dff7a",ve,0,0,.02)};$i.cross=n=>{n.box(1.5,1.5,.1,0,-.75,-.06,"#14161a",w);for(let e of[-1,1])n.geo(new ti(1.3,.22,.02),"#ff3b30",ve,0,0,.02,{rz:e*Math.PI/4})};Object.assign(Tp,$i);var ui={x:0,y:0,z:0,w:0},mr={x:0,y:0,z:0,w:0},Ji={value:{x:0,y:0,z:0,w:0}},Qa={value:null},eo={value:null},to={value:null},zp={value:null},Bp=70,Yr=.0061,w1=20,Xl=.0137,Pp=.0105;var _S=n=>Bp*Yr*Math.cos(n*Yr)+w1*Xl*Math.cos(n*Xl+1.3);Ke.common+=`
#ifndef NO_BEND
uniform vec4 uBA; uniform vec4 uBC;
vec3 bendW(vec3 p){ float d = -p.z - ${10}.0;
  p.x += ${Bp}.0*(sin(uBA.x + d*${Yr}) - uBA.w*0. - sin(uBA.x) - d*${Yr}*uBC.x) + ${w1}.0*(sin(uBA.y + d*${Xl}) - sin(uBA.y) - d*${Xl}*uBC.y);
  p.y += uBA.w*(sin(uBA.z + d*${Pp}) - sin(uBA.z) - d*${Pp}*uBC.z) - d*d*.000045; return p; }
#endif
`;Ke.project_vertex=`
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelMatrix * mvPosition;
#ifdef USE_FX
	vW = mvPosition.xyz;
#endif
#ifndef NO_BEND
	mvPosition.xyz = bendW( mvPosition.xyz );
#endif
mvPosition = viewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;
`;Ke.worldpos_vertex=Ke.worldpos_vertex.replace("worldPosition = modelMatrix * worldPosition;",`worldPosition = modelMatrix * worldPosition;
#ifndef NO_BEND
 worldPosition.xyz = bendW( worldPosition.xyz );
#endif`);Ke.color_pars_vertex+=`
#ifdef USE_FX
 varying vec3 vW; varying vec2 vMat;
#endif
`;Ke.color_pars_fragment+=`
#ifdef USE_FX
 varying vec3 vW; varying vec2 vMat; uniform vec4 uFx; uniform vec3 uEnvS, uEnvG, uSunV, uSunC;
#endif
`;Ke.color_vertex=`
#ifdef USE_FX
 #ifdef USE_COLOR_ALPHA
	vColor = vec4( color.rgb, 1. ); float mk = color.a;
	#ifdef USE_INSTANCING_COLOR
	 if( mk < .1 ) vColor.rgb *= instanceColor.rgb;
	#endif
	vMat = vec2( mk < .1 ? .55 : mk < .3 ? 1. : mk > .7 && mk < .8 ? .7 : 0., mk > .4 && mk < .6 ? 1. : 0. );
 #else
	vMat = vec2( 0. );
 #endif
#else
${Ke.color_vertex}
#endif`;Ke.color_fragment=`
#ifdef USE_FX
 #ifdef USE_COLOR_ALPHA
	diffuseColor.rgb *= vColor.rgb;
 #endif
#else
${Ke.color_fragment}
#endif`;Ke.opaque_fragment=`
#ifdef USE_FX
	vec3 fxV = normalize( vViewPosition );
	float dz = -vW.z - 13.4;
	float hd = smoothstep( -1., 7., dz )*( 1. - smoothstep( 16., 62., dz ) );
	float hx = ( vW.x - uFx.x )/( 1.7 + max( dz, 0. )*.11 ); hd *= exp( -hx*hx )*exp( -max( vW.y - .9, 0. )*.8 );
	float lm = mod( uFx.z - vW.z, 48. ) - 24., lx = ( vW.x + 8.7 )/10.5;
	float lp = exp( -lm*lm/110. - lx*lx )*step( vW.y, 9.2 );
	outgoingLight += diffuseColor.rgb*( vec3( 1., .9, .72 )*hd*1.5 + vec3( 1., .68, .36 )*lp*1.15 )*uFx.y;
	if( vMat.x > 0. ){
		float fr = pow( 1. - saturate( dot( normal, fxV ) ), 3. );
		vec3 R = reflect( -fxV, normal );
		vec3 env = mix( uEnvG, uEnvS, smoothstep( -.12, .3, R.y ) );
		outgoingLight = mix( outgoingLight, env, vMat.x*( .1 + .6*fr ) ) + uSunC*pow( saturate( dot( R, uSunV ) ), 48. )*vMat.x*.9;
	}
	outgoingLight += diffuseColor.rgb*vMat.y*( .35 + 1.15*uFx.y );
#endif
`+Ke.opaque_fragment;for(let n of["basic","lambert","depth","points","phong","distance"])Object.assign(Pi[n].uniforms,{uBA:{value:ui},uBC:{value:mr}});var jt,Pt,Ln,Gl,On,bn=0,vn=0,T1="auto",Fn=2,Lp=1,tf=new Ct,jr=new Vn,A1=new gi(0,0,0,"YXZ"),R1=new N,C1=new N,ot=new et,g1={},nf=n=>g1[n]||(g1[n]=new et(n)),I1="#ffffff",ql,$l={},Yl=[],P1=()=>({kind:"blue",lines:["?"]}),Ye={mode:"game",calm:!1,vehicle:"titine",paint:ta[0],orbit:0,tun:0,lights:0};function Gp(n){P1=n}var ji=class{constructor(e,t,i,s={}){this.cap=t,this.n=0;let r=this.mesh=new Pa(e,i,t);r.instanceMatrix.setUsage(Dh),r.instanceColor=new $s(new Float32Array(t*3).fill(1),3),r.instanceColor.setUsage(Dh),r.frustumCulled=!1,r.castShadow=!!s.cast,r.receiveShadow=!!s.receive,r.renderOrder=s.order||0,r.count=0,r.visible=!1,Ln.add(r)}put(e,t,i,s=1,r=0,a,o=0,c=0,u,f){if(this.n>=this.cap)return;let p=this.n++;jr.setFromEuler(A1.set(o,r,c)),tf.compose(R1.set(e,t,i),jr,C1.set(s,u===void 0?s:u,f===void 0?s:f)),tf.toArray(this.mesh.instanceMatrix.array,p*16);let d=a?a.isColor?a:nf(a):nf(I1),h=this.mesh.instanceColor.array;h[p*3]=d.r,h[p*3+1]=d.g,h[p*3+2]=d.b}flush(){let e=this.mesh;e.count=this.n,e.visible=this.n>0,this.n&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,this.n*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,this.n*3),e.instanceColor.needsUpdate=!0),this.n=0}},MS={cub:90,car0:40,car1:40,car2:40,car3:40,tree:70,bush:60,poplar:80,fir:110,cone:90,barrier:16,post:90,trace:260,splat:16,limb:8,lamp:10,fan:60,house:30,tower:26,hay:40,cow:30,item:60,signback:8,tunnel:22,arm:12},SS={ice:1,grease:1,hole:1,post:1,km:1,trace:1,splat:1};function he(n,...e){let t=$l[n];t||(t=$l[n]=new ji(Ap(n),MS[n]||14,ql,{cast:!SS[n],receive:!0})),t.put(...e)}var L1,jl,no=[],Hp=[],Zh,hi,lr,cr,Ul,kl,Za,qr,Nt,xr,Vp,Wp,Xp,x1,ur;function qp(n){jt=new Bh({canvas:n,antialias:!0,powerPreference:"high-performance"}),jt.outputColorSpace=cn,jt.toneMapping=bl,jt.toneMappingExposure=1.08,jt.shadowMap.enabled=!0,jt.shadowMap.type=Or,Ln=new Ia,Ln.fog=new Ko("#cfe8f2",60,330),Pt=new Dn(60,1,.3,2200),Gl=new Fa("#fff","#888",1.5),Ln.add(Gl),On=new Oa("#fff",3),On.castShadow=!0,Ln.add(On,On.target);let e=On.shadow.camera;e.left=-24,e.right=24,e.top=56,e.bottom=-26,e.near=1,e.far=130,On.shadow.bias=-6e-4,On.shadow.normalBias=.05,Qa.value=new et,eo.value=new et,to.value=new N(0,1,0),zp.value=new et,ql=new Ls({vertexColors:!0,side:li}),Np(ql),TS(),AS(),IS(),Yp(l.theme||"mons",l.sky||"jour"),io()}function Np(n){n.defines={...n.defines||{},USE_FX:""},n.onBeforeCompile=e=>{Object.assign(e.uniforms,{uFx:Ji,uEnvS:Qa,uEnvG:eo,uSunV:to,uSunC:zp},n.userData.u||{}),n.userData.patch&&n.userData.patch(e)},n.customProgramCacheKey=()=>n.userData.key||"fx"}function ES(){let e=new Uint8Array(262144),t=[];for(let r=0;r<4;r++){let a=8<<r,o=new Float32Array(a*a).map(Math.random);t.push([a,o])}let i=(r,a,o,c)=>{let u=o/256*r,f=c/256*r,p=u|0,d=f|0,h=u-p,x=f-d,y=h*h*(3-2*h),g=x*x*(3-2*x),m=(v,T)=>a[T%r*r+v%r];return(m(p,d)*(1-y)+m(p+1,d)*y)*(1-g)+(m(p,d+1)*(1-y)+m(p+1,d+1)*y)*g};for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=(r*256+a)*4,c=0,u=.5;for(let[f,p]of t)c+=i(f,p,a,r)*u,u*=.5;e[o]=c*272,e[o+1]=Math.random()*255,e[o+2]=Math.random()*255,e[o+3]=255}let s=new Ur(e,256,256);return s.wrapS=s.wrapT=qs,s.minFilter=fs,s.magFilter=Sn,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var wS="float terr(float x, float s){ float a = abs(x + 7.) - 21.; return smoothstep(0., 46., a)*uHill*(3.2 + 2.6*sin(s*.0196349 + x*.021) + 2.2*sin(s*.0327249 - x*.034 + 1.7)) - smoothstep(-3., 2., a)*.25; }";function $p(n,e){let t=Math.abs(n+7)-21;if(t<-3)return 0;let i=(s,r,a)=>{let o=kt((a-s)/(r-s),0,1);return o*o*(3-2*o)};return i(0,46,t)*hi.uHill.value*(3.2+2.6*Math.sin(e*.0196349+n*.021)+2.2*Math.sin(e*.0327249-n*.034+1.7))-i(-3,2,t)*.25}function TS(){x1=ES();let n=[-190,-130,-95,-70,-52,-40,-31,-25,-21.4,-10.2,-7.2,0,7.1,8.4,12,18,26,36,50,70,100,140,190],e=[];for(let f=18;f>-390;f-=f>-40?4:f>-140?7:13)e.push(f);let t=[],i=[],s=[];e.forEach(f=>n.forEach(p=>{t.push(p,0,f),i.push(0,1,0)}));let r=n.length;for(let f=0;f<e.length-1;f++)for(let p=0;p<r-1;p++){let d=f*r+p;s.push(d,d+1,d+r,d+1,d+r+1,d+r)}let a=new qt;a.setAttribute("position",new it(t,3)),a.setAttribute("normal",new it(i,3)),a.setIndex(s),hi={uNoise:{value:x1},uHill:{value:.5},uGrass:{value:new et},uF:{value:[0,1,2,3,4].map(()=>new et)},uSmooth:{value:1e6},uTulip:{value:0},uHaze:{value:new et},uIce:{value:0},uTime:{value:0},uEnt:{value:1e6}};let o=new Ls;o.userData={key:"road",u:hi,patch(f){f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uHill; uniform vec4 uFx;
${wS}`).replace("#include <beginnormal_vertex>","float sR = uFx.z - position.z; vec3 objectNormal = normalize( vec3( ( terr( position.x - 1.5, sR ) - terr( position.x + 1.5, sR ) )/3., 1., -( terr( position.x, sR - 1.5 ) - terr( position.x, sR + 1.5 ) )/3. ) );").replace("#include <begin_vertex>","vec3 transformed = position; transformed.y += terr( position.x, sR );"),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D uNoise; uniform vec3 uGrass, uHaze; uniform vec3 uF[5]; uniform float uSmooth, uTulip, uTime, uEnt;
      float ln( float x, float c, float w ){ float f = fwidth( x )*.8; return ( 1. - smoothstep( w*.5 - f, w*.5 + f, abs( x - c ) ) )*min( 1., w/( f*1.4 ) + .15 ); }
      float road01; float wetK;`).replace("#include <color_fragment>",`
      float x = vW.x, s = uFx.z - vW.z; float d0 = -vW.z;
      vec4 n1 = texture2D( uNoise, vec2( x, s )/7.5 ), n2 = texture2D( uNoise, vec2( x, s )/60. ), n3 = texture2D( uNoise, vec2( x*2., s*.25 )/15. );
      float inR = step( -7.15, x )*step( x, 7.05 ), inO = step( -21.25, x )*step( x, -10.25 ); road01 = max( inR, inO );
      // bretelle d'acc\xE8s : m\xEAme asphalte, elle arrive en courbe et rejoint la bande d'urgence
      float eu = d0 - uEnt, et = max( 0., 1. - eu/ENT_LEN ), ex = 5.2 + ENT_L*et*et, inE = step( -ENT_AV, eu )*step( eu, ENT_LEN )*step( 7.05, x );
      float ramp = inE*step( abs( x - ex ), ENT_D ), nez = inE*( 1. - ramp )*step( x, ex )*step( ex - ENT_D - 7.05, 3.4 );
      float fus = step( 0., eu )*step( ex - ENT_D, 7.05 )*step( eu, ENT_LEN );                                     // l\xE0 o\xF9 les deux chauss\xE9es se touchent
      road01 = max( road01, max( ramp, nez ) );
      vec3 c;
      if( ramp + nez > .5 ){
        float b2 = .125 + .035*n2.r + .035*( n1.r - .5 ); c = vec3( b2*.97, b2, b2*1.07 ); float dx = x - ex; c *= 1. - .12*smoothstep( .3, .0, abs( abs( dx ) - .75 ) )*ramp;
        float M = ramp*( ln( dx, ENT_D - .16, .16 ) + ln( dx, .16 - ENT_D, .16 )*( 1. - fus ) ) + nez*step( .5, fract( ( s - x*1.4 )/3.2 ) );     // bords, et z\xE9bras dans la pointe
        c = mix( c, vec3( .8, .8, .76 ), clamp( M, 0., 1. )*.85 );
      } else if( road01 > .5 ){
        float nw = step( uSmooth, d0 );
        float lane = floor( ( x + 7. )/3.5 ), cell = floor( s/15. );
        vec4 h = textureLod( uNoise, ( vec2( lane + ( inO > .5 ? 17. : 0. ), cell ) + .5 )/256., 0. );
        float base = mix( .108 + .035*n2.r + .03*( n1.r - .5 ), .058 + .008*n1.r, nw );
        c = vec3( base*.97, base, base*1.07 );
        float patch1 = step( .74, h.g )*( 1. - nw )*step( .16, fract( s/15. ) )*step( fract( s/15. ), .16 + .3 + h.b*.45 ); c *= 1. - .38*patch1;
        c += vec3( .03 )*step( .9, h.b )*( 1. - nw );
        float wt = abs( fract( ( x + 7. )/3.5 ) - .5 ); c *= 1. - .13*smoothstep( .1, .0, abs( wt - .22 ) );       // traces de roues
        c *= 1. - .3*( 1. - smoothstep( .0, .012, abs( n3.r - .55 ) ) )*smoothstep( .55, .75, n2.r )*( 1. - nw )*smoothstep( 70., 15., d0 );  // fissures
        float jt = abs( fract( s/15. + .5 ) - .5 )*15.; c *= 1. - .25*( 1. - smoothstep( .05, .05 + fwidth( s )*1.5, jt ) )*( 1. - nw )*smoothstep( 80., 20., d0 );
        float wear = mix( .62 + .38*smoothstep( .3, .55, n1.r ), 1., nw );
        float dash = smoothstep( 0., .1, fract( s/12. ) - .03 )*smoothstep( .0, .1, .3 - fract( s/12. ) );
        dash = mix( dash, .25, smoothstep( 3., 9., fwidth( s ) ) );
        float L = ln( x, -6.85, .2 ) + ( ln( x, -3.5, .17 ) + ln( x, 0., .17 ) )*dash + ln( x, 3.48, .32 ) + ln( x, 6.85, .18 )*mix( 1., step( .5, fract( s/4. ) ), fus );
        L += ln( x, -10.55, .2 ) + ln( x, -21., .2 ) + ( ln( x, -13.95, .17 ) + ln( x, -17.45, .17 ) )*dash;
        c = mix( c, vec3( .8, .8, .76 ), clamp( L, 0., 1. )*wear*.92 );
        // rainures sonores au bord de la bande d'arr\xEAt d'urgence
        c *= 1. - .35*ln( x, 3.85, .22 )*step( .5, fract( s*1.6 ) )*smoothstep( 60., 15., d0 );
      } else if( x > -10.25 && x < -7.15 ){ c = mix( vec3( .13, .125, .115 ), uGrass*.62, smoothstep( .38, .55, n1.r ) );
      } else {
        float side = x > 0. ? x - 7. : -21.2 - x;
        vec3 gr = uGrass*( .62 + .55*n1.r + .35*( n2.r - .5 ) );
        float fw = 34. + 22.*step( 0., x ), fi = floor( s/60. ), fj = floor( side/fw );
        vec4 h = textureLod( uNoise, ( vec2( fi + ( x > 0. ? 40. : 80. ), fj + 7. ) + .5 )/256., 0. );
        int k = int( floor( h.g*4.99 ) ); vec3 fc = k == 0 ? uF[0] : k == 1 ? uF[1] : k == 2 ? uF[2] : k == 3 ? uF[3] : uF[4];
        float rows = h.b > .5 ? sin( side*3.4 ) : sin( s*2.6 ); rows *= smoothstep( 1.6, .3, max( fwidth( side*3.4 ), fwidth( s*2.6 ) ) );
        if( uTulip > .5 ) fc = mix( fc, uF[ int( mod( fj*2. + floor( side/3.2 ) + fi, 5. ) ) ], .85 );
        fc *= .8 + .22*rows + .25*( n2.r - .5 );
        float ed = smoothstep( .0, 1.6, min( mod( side, fw ), mod( s, 60. ) ) );
        c = mix( gr, fc, smoothstep( 13., 17., side )*mix( .55, 1., ed ) );
        c = mix( vec3( .2, .185, .16 )*( .8 + .4*n1.r ), c, smoothstep( .3, 1.5, side + ( n1.r - .5 )*1.2 ) );
      }
      wetK = uFx.w*road01; c *= 1. - .42*wetK;
      diffuseColor.rgb = c;`).replace("#include <opaque_fragment>",`
      if( wetK > 0. ){ vec3 vv = normalize( vViewPosition ); float f0 = pow( 1. - saturate( dot( normal, vv ) ), 4. ); float pd = smoothstep( .38, .62, texture2D( uNoise, vec2( vW.x, uFx.z - vW.z )/17. ).r );
        float rip = texture2D( uNoise, vec2( vW.x, uFx.z - vW.z )*.9 + uTime*.7 ).g; outgoingLight = mix( outgoingLight, uHaze*( .85 + .3*rip*pd ), wetK*clamp( ( .1 + .75*f0 )*( .35 + .65*pd ), 0., .8 ) ); }
      #include <opaque_fragment>`)}},o.defines={ENT_LEN:St.len.toFixed(1),ENT_L:St.large.toFixed(1),ENT_AV:St.avant.toFixed(1),ENT_D:St.demi.toFixed(2)},Np(o),Zh=new pn(a,o),Zh.frustumCulled=!1,Zh.receiveShadow=!0,Ln.add(Zh);let c=new Ls({vertexColors:!0,side:li});c.userData={key:"rail",u:{uEnt:hi.uEnt},patch(f){f.fragmentShader=`uniform float uEnt;
`+f.fragmentShader.replace("#include <color_fragment>",`float eu = -vW.z - uEnt; if( eu > ${St.rail[0].toFixed(1)} && eu < ${St.rail[1].toFixed(1)} ) discard;
#include <color_fragment>`)}},Np(c);let u=(f,p,d=ql)=>{let h=[],x=[],y=[],g=[],m=[[0,.86,0],[.09,.78,1],[.02,.68,.3],[.09,.58,1],[0,.5,0]];e.forEach(M=>m.forEach(E=>{h.push(f+p*E[1]*0+p*E[0],E[1],M),x.push(p*.8,.45,0);let C=.5+.3*E[2];y.push(C,C*1.02,C*1.06,.75)}));let v=m.length;for(let M=0;M<e.length-1;M++)for(let E=0;E<v-1;E++){let C=M*v+E;g.push(C,C+1,C+v,C+1,C+v+1,C+v)}let T=new qt;T.setAttribute("position",new it(h,3)),T.setAttribute("normal",new it(x,3)),T.setAttribute("color",new it(y,4)),T.setIndex(g);let b=new pn(T,d);return b.frustumCulled=!1,b.castShadow=!0,Ln.add(b),b};L1=u(7.75,-1,c),u(-7.95,1),u(-9.6,-1)}var Fl,Ja;function AS(){let n=(i,s,r)=>{let a=new xt(i,i,r-s,48,1,!0);return a.translate(0,(s+r)/2,0),a.scale(-1,1,1),a};Ul=document.createElement("canvas"),Ul.width=qi,Ul.height=Pl,Fl=new Bi(Ul),Fl.colorSpace=cn,Fl.wrapS=qs,kl=document.createElement("canvas"),kl.width=Xi,kl.height=Ll,Ja=new Bi(kl),Ja.colorSpace=cn,Ja.premultiplyAlpha=!0,Ja.wrapS=qs;let e=1500,t=-e*(1-jh)/jh*.9;lr=new pn(n(1500,t,e*.95),new ei({map:Fl,fog:!1,depthWrite:!1,depthTest:!1,toneMapped:!1})),lr.material.defines={NO_BEND:""},lr.renderOrder=-20,lr.frustumCulled=!1,Ln.add(lr),cr=new pn(n(1300,-14,300),new ei({map:Ja,blending:Hu,blendSrc:Vu,blendDst:xl,fog:!1,depthWrite:!1,depthTest:!1,toneMapped:!1})),cr.material.defines={NO_BEND:""},cr.renderOrder=-19,cr.frustumCulled=!1,Ln.add(cr)}var Yt=bs.jour,N1=.5;function Yp(n,e){Yt=bs[e];let t=Qr[n];if(jt){d1(Ul,e),Fl.needsUpdate=!0,p1(kl,t.sk||n,e),Ja.needsUpdate=!0,hi.uGrass.value.set(t.grass);for(let i=0;i<5;i++)hi.uF.value[i].set(t.fields[i%t.fields.length]);hi.uHill.value=N1=t.hill*1.15,hi.uTulip.value=t.red?1:0,hi.uHaze.value.set(Yt.haze),Ln.fog.color.set(Yt.haze),Qa.value.set(Yt.g[1]).lerp(nf(Yt.haze),.45),eo.value.set(Yt.gnd).multiplyScalar(.45),zp.value.set(Yt.key).multiplyScalar(Yt.keyI*.55)}}var gr=[];function b1(n){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,0,32,32,32);n==="soft"?(i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.5,"rgba(255,255,255,.45)"),i.addColorStop(1,"rgba(255,255,255,0)")):(i.addColorStop(0,"#fff"),i.addColorStop(.18,"rgba(255,255,255,.75)"),i.addColorStop(.45,"rgba(255,255,255,.2)"),i.addColorStop(1,"rgba(255,255,255,0)")),t.fillStyle=i,t.fillRect(0,0,64,64);let s=new Bi(e);return s.colorSpace=cn,s}function RS(){let t=document.createElement("canvas");t.width=64,t.height=256;let i=t.getContext("2d"),s=i.createImageData(64,256);for(let a=0;a<256;a++)for(let o=0;o<64;o++){let c=1-a/255,u=(o+.5)/64*2-1,f=.16+c*.24,p=y=>Math.exp(-((u-y)*(u-y))/(f*f)),d=Math.min(1,(1-Math.abs(u))*6),h=Math.min(1,(p(-.42)+p(.42))*.9)*d*Math.pow(1-c,.8)*Math.min(1,c*14),x=(a*64+o)*4;s.data[x]=s.data[x+1]=s.data[x+2]=255,s.data[x+3]=h*255}i.putImageData(s,0,0);let r=new Bi(t);return r.colorSpace=cn,r.anisotropy=4,r}function CS(n){let i=document.createElement("canvas");i.width=128,i.height=512;let s=i.getContext("2d"),r=7+n*31,a=()=>(r=r*16807%2147483647)/2147483647,o=(p,d,h,x,y)=>{let g=[[p,d]],m=p;for(let v=d;v<h;)v+=18+a()*34,m+=(a()-.5)*x+y*12,m=kt(m,14,114),g.push([m,Math.min(v,h)]);return g},c=o(128/2,0,512,62,0),u=[[c,1]];for(let p=0;p<2;p++){let d=c[2+Math.floor(a()*(c.length-6))];u.push([o(d[0],d[1],Math.min(512,d[1]+110+a()*110),40,p?1:-1),.55])}s.lineJoin="miter",s.lineCap="round";for(let[p,d]of[[24,"rgba(255,170,0,.14)"],[14,"rgba(255,186,0,.38)"],[7.5,"rgba(255,208,0,1)"],[2.4,"rgba(255,250,170,1)"]])for(let[h,x]of u)s.strokeStyle=d,s.lineWidth=p*x,s.beginPath(),h.forEach((y,g)=>g?s.lineTo(y[0],y[1]):s.moveTo(y[0],y[1])),s.stroke();let f=new Bi(i);return f.colorSpace=cn,f}function IS(){let n=new oi(1,1),e=b1("soft"),t=b1("hot");Nt=new ji(n,160,new ei({map:t,blending:er,transparent:!0,depthWrite:!1,fog:!1}),{order:12});let i=new oi(1,1);i.rotateX(-Math.PI/2),xr=new ji(i,120,new ei({map:e,color:"#000",transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{order:2}),br=new ji(i,90,new ei({map:t,blending:er,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{order:3});let s=new oi(1,1,1,14);s.rotateX(-Math.PI/2),s.translate(0,0,-.5),jl=new ji(s,8,new ei({map:RS(),blending:er,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),{order:4});for(let a=0;a<3;a++){let o=new oi(1,1);o.translate(0,.5,0),Hp.push(new ji(o,26,new ei({map:CS(a),transparent:!0,depthWrite:!1,fog:!1,side:li,toneMapped:!1}),{order:14}))}Vp=new ji(n,140,new Ls({map:e,transparent:!0,depthWrite:!1,opacity:.6}),{order:10}),Wp=new ji(n,200,new ei({map:t,blending:er,transparent:!0,depthWrite:!1,fog:!1}),{order:13}),Xp=new ji(new ti(1,1,1),260,new Ls({emissive:"#ffffff",emissiveIntensity:.05}),{order:1});let r=(a,o,c,u)=>{let f=[],p=[];for(let y=0;y<a;y++){let g=o(y);f.push(...g,...g),p.push(0,1)}let d=new qt;d.setAttribute("position",new it(f,3)),d.setAttribute("e",new it(p,1));let h=new Xn({uniforms:{t:{value:0},a:{value:0},v:{value:20},c:{value:new et(u)}},transparent:!0,depthWrite:!1,vertexShader:c,fragmentShader:"uniform float a; uniform vec3 c; varying float k; void main(){ gl_FragColor = vec4( c, a*k ); }"}),x=new nl(d,h);return x.frustumCulled=!1,x.renderOrder=15,x.visible=!1,Ln.add(x),x};Za=r(700,()=>[le(-13,13),le(0,16),le(-34,0)],"uniform float t, v; attribute float e; varying float k; void main(){ vec3 p = position; p.y = mod( p.y - t*21., 16. ) - 1.5; p.z = mod( p.z + t*v*.8, 34. ) - 32.; p.y += e*.75; p.z -= e*.024*v; k = .25 + .75*e; gl_Position = projectionMatrix*viewMatrix*vec4( p, 1. ); }","#cfdcf2"),qr=r(90,a=>{let o=Math.random()*Math.PI*1.25-.4,c=le(5.2,11);return[Math.cos(o)*c,4.2+Math.sin(o)*c*.8,le(-90,0)]},"uniform float t, v; attribute float e; varying float k; void main(){ vec3 p = position; p.y = max( p.y, .3 ); p.z = mod( p.z + t*v*1.6, 90. ) - 86. - e*v*.16; k = smoothstep( -86., -40., p.z )*( .2 + .8*e ); gl_Position = projectionMatrix*viewMatrix*vec4( p, 1. ); }","#ffffff"),ur=new pn(new oi(2,2),new Xn({uniforms:{a:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:"uniform float a; void main(){ gl_FragColor = vec4( 1., 1., 1., a ); }"})),ur.frustumCulled=!1,ur.renderOrder=50,ur.visible=!1,Ln.add(ur)}var br,PS={spark:{n:"s",c:["#ffd27a","#ff9a3c","#fff3c9"],sz:[.14,.34],v:8,up:5,g:16,life:.6},gold:{n:"s",c:["#ffe07a","#ffc12e","#ffffff"],sz:[.25,.5],v:4,up:4,g:4,life:.7},smoke:{n:"m",c:["#8d8f96","#6d7078","#a5a7ad"],sz:[.8,1.8],v:1.6,up:2,g:-1.2,life:1.3,grow:2.2},dust:{n:"m",c:["#b9ab92","#a59a86"],sz:[.6,1.2],v:3,up:1.4,g:0,life:.7,grow:2.4},spray:{n:"m",c:["#c6cede","#aeb8cc"],sz:[.4,.8],v:1.4,up:1.5,g:3,life:.4,grow:2.2},fire:{n:"s",c:["#ff8a1e","#ffb52e","#ff5a14","#ffe08a"],sz:[.9,2.2],v:5,up:5,g:-1.5,life:.75},caramel:{n:"b",c:["#c47a2c","#a85f1c","#e3a350"],box:[.24,.17,.24],v:6,up:4.5,g:13,life:1},mousse:{n:"m",c:["#ffffff","#f7efd8"],sz:[.07,.19],v:.8,up:2.1,g:5,life:.65,grow:.8},fat:{n:"m",c:["#ffbe2a","#f0a512","#ffd766"],sz:[.3,.75],v:4.6,up:3.2,g:13,life:.75,grow:.9},fries:{n:"b",c:["#ffd34d","#f2b92e","#ffe28a"],box:[.12,.7,.12],v:7,up:7,g:13,life:1.4},confetti:{n:"b",c:["#e8413a","#ffd02e","#2f74c4","#3fae5f","#1d2027","#ffffff"],box:[.22,.3,.03],v:8,up:9,g:6,life:2.6},feather:{n:"b",c:["#ffffff","#f3efe6"],box:[.12,.4,.03],v:4,up:4.5,g:3.5,life:2},glass:{n:"b",c:["#cfe6f7","#9fb9cc"],box:[.1,.1,.05],v:6,up:4,g:16,life:.8}};function Qt(n,e,t,i,s){let r=PS[i];if(r){Fn===0&&(s=Math.ceil(s*.6));for(let a=0;a<s;a++){gr.length>420&&gr.shift();let o=Math.random()*Math.PI*2,c=r.v*(.3+Math.random()*.8);gr.push({k:r,x:n+le(-.5,.5),y:e,z:-t,vx:Math.cos(o)*c,vz:Math.sin(o)*c*.6,vy:r.up*(.4+Math.random()*.8),t:0,life:r.life*(.6+Math.random()*.6),c:wt(r.c),s:r.sz?le(...r.sz):1,r:Math.random()*6,vr:le(-9,9)})}}}function LS(n,e){for(let t=gr.length-1;t>=0;t--){let i=gr[t],s=i.k;if(i.t+=n,i.t>i.life){gr.splice(t,1);continue}i.vy-=s.g*n,i.x+=i.vx*n,i.y+=i.vy*n,i.z+=(i.vz+e*(s.n==="m"?.55:.3))*n,i.y<.06&&(i.y=.06,i.vy*=-.3,i.vx*=.7),i.r+=i.vr*n;let r=i.t/i.life;if(s.n==="s")Wp.put(i.x,i.y,i.z,i.s*(1.6-r),0,ot.set(i.c).multiplyScalar(1.6*(1-r)));else if(s.n==="m")Vp.put(i.x,i.y,i.z,i.s*(1+r*(s.grow||1))*(r>.7?(1-r)/.3:1),0,i.c,0,i.r*.2);else{let a=s.box,o=r>.8?(1-r)/.2:1;Xp.put(i.x,i.y,i.z,a[0]*o,i.r,i.c,i.r*1.3,i.r*.7,a[1]*o,a[2]*o)}}}var or=new Map;function NS(n){let e=JSON.stringify(n),t=or.get(e);if(!t&&(t=m1(n),or.set(e,t),or.size>24)){let i=or.keys().next().value;or.get(i).dispose(),or.delete(i)}return t}var Hl=0;function v1(n,e,t,i,s,r,a=0){let o=Yl[Hl];o||(o=Yl[Hl]=new pn(new oi(1,1),new ei({toneMapped:!1})),o.frustumCulled=!1,Ln.add(o)),Hl++;let c=NS(n);if(o.material.map!==c){let f=!!o.material.map;o.material.map=c,f||(o.material.needsUpdate=!0)}let u=n.kind==="vms"?1:.96-.18*Ye.lights*(1-Ye.tun);o.material.color.setRGB(u,u,u),o.position.set(e,t,i),o.scale.set(s,r,1),o.rotation.y=a,o.visible=!0}function jp(){for(let n of or.values())n.dispose();or.clear();for(let n of l.bridges||[])n.sign=null;for(let n of Yl)n.material.map=null,n.material.needsUpdate=!0}function io(){if(!jt)return;let n=jt.domElement;bn=n.clientWidth||innerWidth,vn=n.clientHeight||innerHeight,Lp=Math.min(devicePixelRatio||1,[1,1.5,2][Fn]),jt.setPixelRatio(Lp),jt.setSize(bn,vn,!1),Pt.aspect=bn/vn,Pt.updateProjectionMatrix()}function rf(n){T1=n,Ol=kp=0,Ka=21.5,Yi("normal"),hr=-4e3,sf=0,D1(n==="low"?0:n==="medium"?1:2)}function D1(n){if(Fn=n,!jt)return;let e=n>0;On.castShadow=e;let t=n===2?2048:1024;On.shadow.mapSize.x!==t&&(On.shadow.mapSize.set(t,t),On.shadow.map&&(On.shadow.map.dispose(),On.shadow.map=null)),io()}var ef="normal",y1=0,hr=-4e3,Dp=0,Up=0,Nl=0,_1=2,sf=0,Ol=0,kp=0,Ka=21.5;function Yi(n,e){ef=n,Dp=Up=0,hr=0,e!==void 0&&(hr=-600,sf=0,D1(e))}function DS(){let n=performance.now(),e=n-y1;if(y1=n,T1!=="auto"||e>500||e<=0||(hr+=e,hr<0))return;Dp+=e,Up++;let t=Dp/Up;if(ef==="hausse"&&hr>1e3&&t>Nl*1.35)return Ol++,Yi("normal",Fn-1);hr<3e3||(ef==="baisse"?t<Nl*.86?Yi("normal"):Fn>0?Yi("baisse",Fn-1):t<48?(Ka=Math.max(Ka,t*1.3),Yi("normal",_1)):Yi("normal"):ef==="hausse"?t>Nl*1.15+1?(Ol++,Yi("normal",Fn-1)):(Ka=Math.max(Ka,t*1.3),Yi("normal")):(sf+=hr,t>Ka&&Fn>0?(Nl=t,_1=Fn,Yi("baisse",Fn-1)):Fn<2&&Ol<2&&kp<5&&t<48&&sf>12e3*(1+2*Ol)?(Nl=t,kp++,Yi("hausse",Fn+1)):Yi("normal")))}var Tn={x:0,y:6,z:3,px:0,py:1,pz:-26,fov:0,roll:0},ct=0,Vl=[],Jh=0,Li=n=>-(n-l.pos);function fn(n,e,t,i,s=1){xr.put(n,.03,e,t*1.5,0,null,0,0,1,i*1.35)}var Zl=["car0","car1","car2","car3"];function Us(n,e,t,i,s,r){let a=Ye.lights;if(a<.1&&!r)return;let o=s?1.25*a:.55*a+(r?.75:0),c=s?[1,.92,.74]:[1,.12,.08];for(let u of[-1,1])Nt.put(n+u*t,i,e+.06,(s?1.9:1.15)*(.7+.5*o),0,ot.setRGB(c[0]*o,c[1]*o,c[2]*o)),Yt.wet&&Fn>0&&br.put(n+u*t,.05,e+2.4,.8,0,ot.setRGB(c[0]*o*.5*Yt.wet,c[1]*o*.5*Yt.wet,c[2]*o*.5*Yt.wet),0,0,1,6.5)}function Zp(n){if(!jt)return;ct+=n,DS();let e=l.player,t=l.pos||0,i=Rt(),s=l.mode==="play",r=Ye.mode==="garage",a=t+10;ui.x=a*Yr%(Math.PI*2),ui.y=(a*Xl+1.3)%(Math.PI*2),ui.z=a*Pp%(Math.PI*2),ui.w=Math.min(9,1.5+hi.uHill.value*5.5),mr.x=Math.cos(ui.x),mr.y=Math.cos(ui.y),mr.z=Math.cos(ui.z);let o=Math.atan(_S(a));Ye.tun+=((l.tunnel?1:0)-Ye.tun)*Math.min(1,n*3.5);let c=Ye.tun,u=Ye.lights=Math.max(Yt.lights,c*.9),f=l.fog||0;Gl.color.set(Yt.amb),Gl.groundColor.set(Yt.gnd),Gl.intensity=Yt.ambI*(1-.5*c)*(1+(l.fin?1.1*u*Zi(l.fin.t,1.5,1.5):0)),On.color.set(Yt.key).lerp(nf(I1),.28),On.intensity=Yt.keyI*(1-c)*(1-.5*f);let p=Yt.sun?(Yt.sun.x-.5)*2:.3;On.position.set(kt(p,-.55,.55)*52,62,-12),On.target.position.set(0,0,-30),to.value.set(p*.7,.55,-.6).normalize();let d=70,h=325;Ln.fog.near=d*(1-f)+8*f,Ln.fog.far=h*(1-f)+62*f,Yt.rain&&(Ln.fog.near*=.55,Ln.fog.far*=.86),Ji.value.x=e.x,Ji.value.y=u,Ji.value.z=t%960,Ji.value.w=(Yt.wet||0)*(1-c),hi.uSmooth.value=l.smoothFrom===void 0?1e6:l.smoothFrom-t,hi.uTime.value=ct%10,lr.rotation.y=o+ct*6e-4,cr.rotation.y=-Math.PI/2+o,lr.position.set(Pt.position.x,0,Pt.position.z),cr.position.copy(lr.position),cr.visible=c<.8,Hl=0,hi.uHill.value=Ye.mode==="aire"?0:N1;let x=l.bridges.find(M=>M.kind==="entree"&&M.s+M.len>t-20&&M.s<t+330+60&&Ye.mode!=="aire"&&Ye.mode!=="garage"),y=M=>x&&M>x.s+St.rail[0]-1&&M<x.s+St.rail[1]+1;hi.uEnt.value=x?x.s-t:1e6,L1.castShadow=!(x&&x.s-t<40);let g=Math.floor((t-14)/8);for(let M=0;M<30;M++){let E=(g+M)*8,C=Li(E);if(C<-230)break;y(E)||he("post",7.86,0,C),C>-120&&he("post",-8.05,0,C)}let m=Math.floor((t-60)/48);for(let M=0;M<8;M++){let E=(m+M)*48+24,C=Li(E);if(!(C>14)&&!(zS(E)||Ye.mode==="aire"&&C>-20)&&(he("lamp",-8.8,0,C),u>.3)){let _=u*1.1;for(let R of[-1,1])Nt.put(-8.8+R*2.6,9.9,C+.3,3.2,0,ot.setRGB(1*_,.7*_,.38*_))}}let v=Math.floor((t-14)/100);for(let M=0;M<4;M++)(!x||Math.abs((v+M)*100-x.s-60)>75)&&he("km",8.9,0,Li((v+M)*100));BS(),Ye.mode==="aire"?OS(n):(HS(),XS(),qS(n),VS(),$S(n),l.fin?YS(n):jS(n,r));for(let M=Vl.length-1;M>=0;M--){let E=Vl[M];E.t+=n;let C=E.t/1.15;if(C>1.5){Vl.splice(M,1);continue}let _=Math.min(1,C);he("hen",E.x+(Pt.position.x*.9+.2-E.x)*_,.8+Math.sin(_*1.9)*4.9-(C>1?(C-1)*9:0),E.z+(Pt.position.z-2.6-E.z)*_*_,.9+.1*_,Math.sin(E.t*9)*.5,null,-.25+Math.sin(E.t*13)*.3,Math.sin(E.t*11)*.35+E.t*(C>1?4:0)),Math.random()<n*26&&Qt(E.x+(Pt.position.x-E.x)*_,2+_*2.5,-(E.z+(Pt.position.z-3-E.z)*_*_),"feather",1)}let T=l.fin?l.fin.v:s||l.mode==="title"||l.mode==="dying"?s?wi():20:0;Yt.rain&&T&&Fn>0&&!c&&Math.random()<n*30&&Qt(e.x+(Math.random()<.5?-.7:.7),.2,10-.4,"spray",1),l.lives===1&&s&&Math.random()<n*9&&Qt(e.x,1.1,13,"smoke",1),LS(n,T),Za.visible=!!Yt.rain&&c<.5,Za.visible&&(Za.material.uniforms.t.value=ct%1e3,Za.material.uniforms.v.value=T,Za.material.uniforms.a.value=.42*(1-c));let b=s&&(l.gear===2||l.fly>0)&&!l.stop;qr.material.uniforms.a.value+=((b?l.fly>0?.7:.34:0)-qr.material.uniforms.a.value)*Math.min(1,n*4),qr.visible=qr.material.uniforms.a.value>.02,qr.material.uniforms.t.value=ct%1e3,qr.material.uniforms.v.value=Math.max(20,T*1.4),ur.material.uniforms.a.value=Math.min(.85,(l.flash||0)*2.4),ur.visible=l.flash>0,Ye.calm&&(l.flash=0,l.shake=Math.min(l.shake||0,.1),ur.visible=!1),US(n,r,T);for(let M in $l)$l[M].flush();Nt.flush(),xr.flush(),br.flush(),Vp.flush(),Wp.flush(),Xp.flush(),jl.flush();for(let M of Hp)M.flush();for(let M=Hl;M<Yl.length;M++)Yl[M].visible=!1;jt.render(Ln,Pt)}function US(n,e,t){let i=l.player,s=bn/vn<.8,r=Math.min(1,n*7),a=l.shake||0,o=i.lift||0;if(e){Ye.orbit+=n*.35;let g=Ye.orbit,m=s?9.6:8.4,v=i.x,T=-10-1.8;Pt.position.set(v+Math.sin(g)*m,2.7,T+Math.cos(g)*m),Pt.fov=s?56:36,Pt.setViewOffset(bn,vn,s?0:bn*.16,vn*(s?.16:0),bn,vn),Pt.lookAt(v,1.15,T),Pt.updateProjectionMatrix(),Tn.fov=0;return}if(Ye.mode==="aire"){Pt.position.set(fr+4.3,.03+1.9,dr+2.7),Pt.fov=s?50:32,Pt.setViewOffset(bn,vn,s?0:bn*.17,s?vn*.2:0,bn,vn),Pt.lookAt(fr-.3,.03+1.12,dr-.1),Pt.updateProjectionMatrix();return}let c=l.mode==="title",u=l.fin?Zi(l.fin.t,.5,2):0,f=i.x*(s?.74:.5),p=(s?6.6:4.7)+o*2.6*(1-Ye.tun)-Ye.tun*.9-(c?1.2:0),d=s?-1.3:-.6;Tn.x+=(f-Tn.x)*r,Tn.y+=(p-Tn.y)*Math.min(1,n*4),Tn.z+=(d-Tn.z)*r,Tn.roll+=(-(i.vx||0)*.0035-Tn.roll)*Math.min(1,n*5);let h=l.mode==="play"?[0,2.5,9][l.gear]+(l.fly>0?9:0)-6*Math.min(1,l.drag||0):2.5;Tn.fov+=(h-Tn.fov)*Math.min(1,n*3);let x=(s?58:0)+(s?Tn.fov:0),y=s?Uh.radToDeg(2*Math.atan(Math.tan(Uh.degToRad(x/2))/(bn/vn))):52+Tn.fov*.8;if(y=Math.min(y,104),l.fin||(zl=0),Pt.fov=y,Pt.position.set(Tn.x+(a?le(-1,1)*a*.45:0),Tn.y+(a?le(-1,1)*a*.4:0)+(t>30?Math.sin(ct*31)*.012:0),Tn.z),jr.setFromEuler(A1.set(s?-.262-o*.05:-.17-o*.06,0,Tn.roll)),Pt.quaternion.copy(jr),u>0){kS(u,s,n,a);return}Pt.setViewOffset(bn,vn,(c||Ye.banner)&&!s?-bn*(Ye.banner?.19:-.17):0,s?-vn*.04:0,bn,vn),Pt.updateProjectionMatrix()}var zl=0,M1=new N,Kh=new Dn,S1=new Vn;function kS(n,e,t,i){zl+=((l.mode==="finale"?0:1)-zl)*Math.min(1,t*3);let s=l.fin.t,r=Zi(s,3.2,2.2),a=l.player.x+(e?1.35:1.9)+Math.sin(s*.22)*.25,o=1.75-.15*r,c=(e?7:7.6)-1.7*r;Kh.position.set(a+(i?le(-1,1)*i*.12:0),o+(i?le(-1,1)*i*.1:0),-12+c),M1.set(l.player.x+(e?.62:.5)+.25*r,e?1.75-.3*r:1.7-.25*r,-12),Kh.lookAt(M1),S1.copy(jr).slerp(Kh.quaternion,n),Pt.position.lerp(Kh.position,n),Pt.quaternion.copy(S1),Pt.fov=Pt.fov+((e?68:40)-Pt.fov)*n,Pt.setViewOffset(bn,vn,e?0:bn*.17*zl,e?vn*(-.04*(1-n)+.21*zl):0,bn,vn),Pt.updateProjectionMatrix()}var ar=0,Cp=new N,FS=new N(0,1,0),fr=15.4,dr=-14,Fp={t:0,drink:0};function Ip(n,e,t,i){let s=Math.cos(i),r=Math.sin(i);return[fr+n*s+t*r,e,dr-n*r+t*s]}function pr(n,e){he("limb",n[0],n[1],n[2],1);let t=$l.limb,i=t.n-1;Cp.set(e[0]-n[0],e[1]-n[1],e[2]-n[2]);let s=Cp.length();jr.setFromUnitVectors(FS,Cp.normalize()),tf.compose(R1.set(...n),jr,C1.set(1,s,1)),tf.toArray(t.mesh.instanceMatrix.array,i*16)}function OS(n){ar+=n;let e=.03,t=1.05,i=ar%4.6/4.6,s=i<.5?0:i<.6?(i-.5)*10:i<.82?1:i<.92?1-(i-.82)*10:0,r=s*s*(3-2*s);Fp.t=ar,Fp.drink=r,he("guyset",fr,e,dr,1,t),he("tree",fr-1.5,e-.1,dr-6.5,1.35,2),he("tree",fr+6,e-.1,dr-9,1.6,1),he("bush",fr-5,e-.1,dr-3.4,1.1,1);let a=Ip(0,e,-.62,t),o=Math.sin(ar*1.6)*.006;he("guybody",a[0],a[1]+o,a[2],1,t);let c=Ip(0,e+1.24+o,-.62,t);he("guyhead",c[0],c[1],c[2],1,t+(1-r)*Math.sin(ar*.7)*.45,null,-.42*r+(1-r)*Math.sin(ar*.9)*.05);let u=(m,v,T)=>Ip(m,e+v,T-.62,t),f=u(.29,1.13,0),p=[.05,1.3,.3],d=[.36,.9,.52],h=d.map((m,v)=>m+(p[v]-m)*r),x=u((.29+h[0])/2+.16,(1.13+h[1])/2-.12-.06*r,h[2]/2+.02),y=u(...h);pr(f,x),pr(x,y),pr(u(-.29,1.13,0),u(-.42,.86,.2)),pr(u(-.42,.86,.2),u(-.24,.84,.56));let g=u(h[0],h[1]-.07,h[2]+.05);he("can",g[0],g[1],g[2],1,t,null,-1.35*r),xr.put(fr,e+.04,dr,4,0,null,0,0,1,3);for(let m=0;m<7;m++){let v=21+m*7%5*2.4,T=26-(ar*v+m*47)%260,b=m%3;he(m===4?"truck":Zl[m%4],at[b],0,T-30,1,0,["#d9423f","#3f7fc4","#f0f0ec","#e6b045","#3f9a5d","#2c3038","#dd6a34"][m]),fn(at[b],T-32,2,4),Us(at[b],T-30,.62,.74,!1);let M=-170+(ar*(v+6)+m*39)%230;he(m===2?"van":Zl[(m+1)%4],Cf[b],0,M,1,Math.PI,["#f2f2ee","#7d3f86","#d9423f","#9aa3b0","#2f74c4","#eeb43a","#1f8f95"][m])}}var zS=n=>(l.bridges||[]).some(e=>e.kind==="tunnel"&&n>e.s-2&&n<e.s+e.len+2);function BS(){for(let n of l.deco){let e=Li(n.s);if(e<-330||Ye.mode==="aire"&&n.x>0&&e>-34||Fn===0&&e<-200)continue;let t=$p(n.x,l.pos%960-e),i=n.seed||0,s=n.x<-8;switch(n.kind){case"house":he("house",n.x,t-.2,e,.95+n.sc*.12,(s?Math.PI:0)+(i%1-.5)*.3,["#b8583f","#a5523c","#e9ddc6","#c9795a","#f0e6d2"][Math.floor(i%5)]);break;case"tower":he("tower",n.x,t,e,9+i%5,0,null,0,0,n.h||20,9+i%4);break;case"frit":he("frit",n.x,t,e,1.05,s?Math.PI/2:-Math.PI/2+.9),Ye.lights>.3&&Nt.put(n.x-.9,t+2.1,e+1.2,6,0,ot.setRGB(.8,.55,.25));break;case"turbine":he("turbine",n.x,t,e,1),he("blades",n.x,t+26.3,e+1.4,1,.25,null,0,ct*.9+i);break;case"windmill":he("windmill",n.x,t,e,1.1),he("sails",n.x,t+8.2,e+2.6,1.1,0,null,0,ct*.5+i);break;case"pylon":he("pylon",n.x,t,e,1.2);break;case"aire":he("aire",n.x+3,t+.05,e,1.1,-.35);break;case"cow":he("cow",n.x,t,e,1.05,i);break;case"hay":he("hay",n.x,t,e,1,i);break;default:he(n.kind,n.x,t-.1,e,n.sc*(n.kind==="tree"?1.15:1),i,null,0,Math.sin(ct*1.3+i)*.015,n.sc*(n.kind==="poplar"?1.25:1.1))}}}function GS(n,e,t,i=9){for(let s=0;s<i;s++){let r=-6+(t*97+s*37)%15-0;he("fan",r,e+Math.abs(Math.sin(ct*5+s*1.7))*.16,n+1.9,1,Math.PI*0+(s%3-1)*.3,["#d9423f","#ffd02e","#1d2027","#2f74c4","#f4f1e8"][(s+Math.floor(t*5))%5])}}function HS(){for(let n of l.bridges){let e=Li(n.s);if(!(e<-340&&n.kind!=="tunnel"))switch(n.kind){case"gantry":case"vms":{he("gantry",0,0,e);let t=n.sign||(n.sign=P1(n));if(t.kind==="border")he("signback",0,6.3,e+.42,1.06,0,null,0,0,1.55,1),v1(t,0,8.55,e+.56,9.6,4.2);else{let s=t.kind==="vms"?9.6:9.4,r=t.kind==="vms"?-1.4:.4;he("signback",r,6.75,e+.42,1.03),v1(t,r,8.2,e+.56,s,2.7)}break}case"bridge":if(he("bridge",0,0,e),n.tag&&he("tag",-3,0,e),n.folk){let t=Math.sin(ct*6),i=n.folk,s={gilles:4,moussis:4,stilts:2,giants:1,dragon:1,manneken:1,tchantches:2,brabo:1}[i];for(let r=0;r<s;r++)he(i,n.fx+(r-(s-1)/2)*3.1,7.6+Math.abs(Math.sin(ct*5+r*1.3))*.22,e+1.2,i==="dragon"?1.5:1.7,i==="dragon"?0:Math.sin(ct*2+r)*.25,null,0,t*.05*(r%2?1:-1));GS(e,7.55,n.s%7),Math.random()<.06&&Qt(n.fx+le(0,10),10,-e,"confetti",2)}break;case"entree":{he("entsign",8.7,0,Li(n.s-22),1.25);let t=l.pos%960;for(let i=-48;i<74;i+=10)for(let s of[-1,1]){let r=ts(i)+s*2.35,a=e-i;r>8.6&&a<14&&a>-240&&he("post",r,$p(r,t-a),a)}for(let i of[44,52])he("chevron",ts(i)-St.demi-1.1,0,e-i,1);break}case"tunnel":{let t=Math.ceil(n.len/20);for(let i=0;i<t;i++){let s=e-i*20;if(!(s<-330||s>34)&&(he("tunnel",0,0,s),s>-140))for(let r=0;r<4;r++)for(let a of[-3.6,3.6])Nt.put(a,7.1,s-2.5-r*5,1.9,0,ot.setRGB(.5,.42,.28))}he("portal",0,0,e);break}case"toll":he("tollroof",0,0,e);for(let t=0;t<4;t++){let i=t===n.open;he(i?"arrow":"cross",at[t],7,e+3.7,1.1),Nt.put(at[t],7,e+3.9,2.6,0,i?ot.setRGB(.1,.6,.25):ot.setRGB(.6,.1,.08)),i?he("arm",at[t]-1.4,1.1,e+.2,1.05,0,null,0,1.35):he("arm",at[t],0,e+.2,1.05)}break}}}function VS(){for(let n of l.jets)if(!n.fini){let e=Li(n.s);he("can",n.x,n.y,e,6,n.r*.4,null,n.r,0),Nt.put(n.x,n.y+.5,e+.3,3,0,ot.setRGB(.5,.36,.16));for(let t=1;t<4;t++)Nt.put(n.x,n.y+.5-n.vy*t*.025,e+.3+t*1.1,1.8-t*.35,0,ot.setRGB(.3-t*.07,.24-t*.06,.16-t*.04));fn(n.x,e,.5,.5)}}function U1(n,e,t,i){if(l.mode!=="play"&&l.mode!=="pause")return;let s=(e-Rt()-2)/14,r=(1-.5*kt(t,0,1))*(1-kt(s,0,1));if(r<=.02)return;let a=Math.min(Li(e)-4.6,-1),o=Ye.calm?1:i?.72+.28*Math.sin(ct*17):.74+.26*Math.sin(ct*13),c=r*o*(1.25-.35*Ye.lights);jl.put(n,.05,a,3.5,0,i?ot.setRGB(.04*c,.26*c,1.35*c):ot.setRGB(1.1*c,.68*c,.1*c),0,0,1,34),jl.put(n,.055,a,2.6,0,i?ot.setRGB(.16*c,.26*c,.5*c):ot.setRGB(.4*c,.33*c,.16*c),0,0,1,20)}function Jl(n,e,t,i,s,r=0,a=.13){no.length<60&&no.push({x:n,y:e,z:t,h:i,w:s,rz:r,t:0,life:a*(.7+Math.random()*.7),n:Math.floor(Math.random()*3),f:Math.random()<.5?-1:1})}function WS(n,e,t){if(l.star>0&&l.mode==="play"){let i=Ye.calm?.25:Fn?1:.7;if(Math.random()<n*36*i){let r=Math.random()<.5?-1:1,a=le(0,1);Jl(e+r*le(2.6,6+a*15),0,-11-a*46,le(17,23)+a*30,le(3.4,5.5)+a*5,le(-.14,.14),.15)}Math.random()<n*22*i&&Jl(e+le(-.7,.7),1+t+le(-.3,.4),-10-le(.2,3),le(1.6,3.4),le(.5,.95),le(-2.4,2.4),.09),Math.random()<n*20&&Qt(e+le(-1,1),.8+t,10+le(0,3),"gold",1);let s=.5+.5*Math.sin(ct*19);Nt.put(e,1.2+t,-10-1.4,9+s*1.6,0,ot.setRGB(.62,.46,.1)),br.put(e,.05,-10-1.8,9,0,ot.setRGB(.7,.5,.08),0,0,1,13)}for(let i=no.length-1;i>=0;i--){let s=no[i];if(s.t+=n,s.t>s.life){no.splice(i,1);continue}let r=(1-s.t/s.life)*1.5,a=Math.min(1,.35+r);Hp[s.n].put(s.x,s.y,s.z,s.w*s.f*a,0,null,0,s.rz,s.h,1),s.h>8&&(Nt.put(s.x,.7,s.z+.3,4.6,0,ot.setRGB(.9*r,.62*r,.12*r)),br.put(s.x,.05,s.z,7,0,ot.setRGB(.5*r,.36*r,.06*r),0,0,1,7))}}function XS(){for(let e of l.opp){let t=Li(e.s),i=Cf[e.lane];t<-330||(he(e.van?"van":Zl[(e.s*7|0)&0],i,0,t,1,Math.PI,e.color),t>-90&&fn(i,t+2,2,4),Us(i,t+.1,.62,.72,!0))}l.amb&&!l.amb.blocked&&U1(l.amb.x,l.amb.s,l.amb.warn/2,!0);let n=l.amb;if(n&&n.warn<=0){let e=Li(n.s),t=Math.floor(ct*7)%2;he("ambulance",n.x,0,e,1),fn(n.x,e-2.7,2.2,5.6);for(let i of[-1,1]){let s=i>0==!!t?1.6:.15;Nt.put(n.x+i*.55,2.55,e,3.4*s,0,ot.setRGB(.15*s,.35*s,1*s)),br.put(n.x+i*.9,.05,e+1,3.4*s,0,ot.setRGB(.06*s,.14*s,.5*s),0,0,1,7)}}}var E1=2.1;function qS(n){for(let e of l.objs){let t=Li(e.s);if(!(t<-330||t>17)){if(e.ko){let i=e.ko,s=e.type==="car"?Zl[e.v]:{bcone:"bcone",baril:"baril",chou:"chou",pepe:"pepe",panne:"car0",speeder:"speeder",insere:"speeder",truck:"truck",caravan:"car2",tracteur:"tracteur",boar:"boar",velo:"velo",works:"barrier",acc:"car1"}[e.type];s&&he(s,e.x,i.y,t,1,i.r*.6,e.color,i.r*.25,i.r*.5);continue}if(e.bonus){let i=e.type==="item"?e.item:e.type,s=t<-170;if(e.type==="cub"&&s)continue;let r=.55+Math.sin(ct*3.4+e.seed*2)*.12,a=(f1[i]||1)*(e.type==="cub"?1:1.2);he(i,e.x,r,t-.6,a,i==="finchantier"?0:Rp[i]?Math.sin(ct*E1+e.seed*.5)*.8:ct*E1+e.seed*.5,null,Rp[i]||0),t>-90&&(xr.put(e.x,.03,t-.6,1.3,0,null,0,0,1,1.1),e.type!=="cub"&&Nt.put(e.x,r+.6,t-.9,4.4+Math.sin(ct*5)*.4,0,ot.setRGB(.5,.4,.14)));continue}switch(e.type){case"car":he(Zl[e.v||0],e.x,0,t,1,e.choc?Math.sin(ct*21)*.13*e.choc:0,e.color,0,e.choc?Math.sin(ct*17)*.07*e.choc:0),fn(e.x,t-1.8,2,4),Us(e.x,t,.62,.74,!1,e.brake||e.jam);break;case"truck":he(e.choux!==void 0?"chouxtruck":"truck",e.x,0,t,1,0,e.color),fn(e.x,t-5.3,2.6,11),Us(e.x,t,.86,.8,!1,e.brake);break;case"pepe":he("pepe",e.x,0,t,1,e.choc?Math.sin(ct*21)*.13*e.choc:0),fn(e.x,t-1.7,1.8,3.6),Us(e.x,t,.55,.7,!1,Math.sin(ct*2)>.3),Math.floor(ct*2.6)%2&&Nt.put(e.x+.6,.7,t+.1,1.3,0,ot.setRGB(1,.55,.1));break;case"tracteur":he("tracteur",e.x,0,t,1,0,"#3f8f4a"),fn(e.x,t-2,2.4,4.4),Math.floor(ct*3)%2&&Nt.put(e.x,2.95,t-.7,2.4,0,ot.setRGB(1,.55,.1));break;case"grease":he("grease",e.x,0,t,1);break;case"speeder":if(e.dead)break;if(e.skid){let i=e.skid.r;he("speeder",e.x+2.2*Math.sin(i),0,t-2.2+2.2*Math.cos(i),1,i,e.color),fn(e.x,t-2.2,3,4.6);break}if(e.cut||U1(e.x,e.s,e.warn/2.1,!1),e.warn>0)break;he("speeder",e.x,0,t,1,0,e.color),fn(e.x,t-2.2,2,4.6),Us(e.x,t,.7,.76,!1,e.cutT>0),e.right!==void 0&&Math.floor(ct*10)%2&&Nt.put(e.x,.7,t-4.6,2.4,0,ot.setRGB(.9,.9,1));break;case"insere":{if(e.skid){let r=e.skid.r;he("speeder",e.x+2.2*Math.sin(r),0,t-2.2+2.2*Math.cos(r),1,r,e.color),fn(e.x,t-2.2,3,4.6);break}let i=$p(e.x,l.pos%960-t),s=e.ph==="rampe"||e.ph==="sage"?Math.atan2(ts(e.s-e.r.s)-ts(e.s-e.r.s+6),6):kt(-(e.vx||0)/Math.max(e.spd,12),-.5,.5);if(he("speeder",e.x,i,t,1,e.ph==="sage"&&e.x<8.9?.05:s,e.color),t>-150&&fn(e.x,t-2.2,2,4.6),Us(e.x,t,.7,.76+i,!1,e.brake),e.vise>=0&&(e.ph==="rampe"||e.ph==="coupe"&&e.reste>St.tient-.45)&&(l.mode==="play"||l.mode==="pause")){let r=Ye.calm?1:.68+.32*Math.sin(ct*16),a=r*(1.2-.35*Ye.lights),o=at[e.vise];for(let c=0;c<4;c++){let u=a*(1.15-c*.2)*(.75+.25*Math.sin(ct*16-c*1.3));br.put(o,.05,-22-c*7,5.2,0,ot.setRGB(1.15*u,.13*u,0),0,0,1,10)}jl.put(o,.055,-16,3.5,0,ot.setRGB(1.1*a,.15*a,0),0,0,1,34)}break}case"caravan":he("caravan",e.x,0,t,1,Math.cos(l.t*1.4+e.ph)*.05,e.color),fn(e.x,t-4.6,2.4,9.4),Us(e.x,t,.9,.88,!1,!1);break;case"convoi":if(he("convoi",e.x,0,t),fn(e.x,t-6.5,5.6,14),Math.floor(ct*4)%2)for(let i of[-1,1])Nt.put(e.x+i*2.3,1.3,t-.3,2.6,0,ot.setRGB(1,.55,.1));break;case"hole":he("hole",e.x,0,t,1.05,e.seed||0);break;case"ice":he("ice",e.x,0,t);break;case"works":{he("worksign",e.x+(e.lane?-1.3:1.3),0,t+5,1.05),he("barrier",e.x,0,t-.2,1.1),he("barrier",e.x,0,t-e.l,1.1);for(let s=0;s<e.l;s+=4.2)for(let r of[-1,1])he("cone",e.x+r*1.45,0,t-s-1);e.l>32&&he("digger",e.x,0,t-e.l*.5,.82,.12);let i=2+(e.seed>.5?1:0);for(let s=0;s<i;s++)he("worker",e.x-.7+s*.7,0,t-6-s*1.1,1.05,.5-s*.5);if(Math.floor(ct*3+e.seed*2)%2)for(let s of[-1,1])Nt.put(e.x+s*1.1,1.36,t,1.8,0,ot.setRGB(1,.5,.08));break}case"acc":he("car1",e.x-.4,0,t-.4,1,.5,e.c1,0,.03),he("car0",e.x+.5,.12,t-4.6,1,-2.2,e.c2,0,-.12),fn(e.x,t-3.4,3.4,7),he("triangle",e.x,0,t+5),Math.floor(ct*2.4)%2&&Nt.put(e.x-.9,.8,t+.2,1.6,0,ot.setRGB(1,.5,.08)),t>-120&&Math.random()<n*7&&Qt(e.x,1.2,-t+3.6,"smoke",1);break;case"panne":if(he("car2",e.x+.2,0,t,1,.06,e.color),fn(e.x,t-1.8,2,4),he("triangle",e.x,0,t+7),he("panneman",e.x+1.6,0,t-1,1,-.6),Math.floor(ct*2.2)%2)for(let i of[-1,1])Nt.put(e.x+i*.75,.75,t+.1,1.5,0,ot.setRGB(1,.55,.1));break;case"boar":he("boar",e.x,Math.abs(Math.sin(ct*14))*.13*(e.moving?1:0),t-.7,1.15,e.dir>0?Math.PI:0),fn(e.x,t-.7,2,1.2);break;case"chou":he("chou",e.x,0,t,1,0,null),fn(e.x,t-.5,1,1);break;case"baril":he("baril",e.x,0,t,1.1),fn(e.x,t-.5,1,1);break;case"bcone":he("bcone",e.x,0,t,1),fn(e.x,t-.5,1.1,1.1);break;case"velo":he("velo",e.x,0,t,1.05,0,e.color,0,Math.sin(ct*5+e.seed)*.05),fn(e.x,t-.9,.8,1.9);break;case"police":if(he("police",e.x,0,t,1,-.3,"#f4f6fa"),l.mode==="play"){let i=Math.floor(ct*6)%2;Nt.put(e.x+(i?.3:-.3),1.6,t-1.5,2,0,ot.setRGB(.15,.35,1))}break;case"cam":he("cam",e.x,0,t,1.25,.25),!e.checked&&Math.floor(ct*4)%2&&Nt.put(e.x-.1,1.5,t+.2,2,0,ot.setRGB(1,.1,.06));break;case"jamsign":he("jamsign",e.x,0,t,1.15,.12);break}}}}var Wl=[];function $S(n){for(let y=Wl.length-1;y>=0;y--){let g=Wl[y];g.t+=n;let m=g.t/.42;if(m>=1){Wl.splice(y,1);continue}let v=(1-m)*g.k;Nt.put(g.x,g.y,g.z+2,(8+26*m)*g.k,0,ot.setRGB(1.6*v,.85*v,.25*v))}let e=l.boss;if(!e)return;let t=-(e.off+10),i=ct,s=1-e.hp/e.max,r=e.st==="dead",a=r&&l.fin?l.fin.t:0,o=e.hitT>0&&Math.floor(i*24)%2,c=kt(a/1.6,0,1),u=c*c*(3-2*c),f=r?-.28*u+Math.sin(i*31)*.05*(1-u):Math.sin(i*9)*.05,p=r?.1*Math.sin(i*22)*(1-u)-.1*u:0,d=1-.52*u,h=ot.setRGB(d,d*.94,d*.88).clone();he("boss",e.x,f,t,1.12,r?.22*u:0,o?"#ffd9a0":h,0,p),fn(e.x,t-4,8,9);let x=e.st==="warn"||e.st==="charge"?"#ff2a1a":s>.5?"#ff7a1f":"#ffe27a";if(!r)for(let y of e.splats)he("splat",e.x+y.x*1.12,y.y*1.12+f,t-(y.y<3.1?.92:2.14)*1.12,y.r,0,null,0,Math.sin(y.a)*.25);for(let y of[-1,1]){let g=e.x+y*1.15*1.12,m=3.85*1.12+f,v=t-2.02*1.12;r||(he("bosseye",g,m,v,1.05,0,null),Nt.put(g,m,v+.3,3.6+(e.st==="warn"?Math.sin(i*22)*1.2:0),0,ot.set(x).multiplyScalar(1.1))),he("bossarm",e.x+y*3.3,3.6+f,t-1.6,1.05,r?y*.35*u:y*(-.15+Math.sin(i*2.4+y)*.12),r?h:null,r?.1+(y>0?1.15:.8)*u:.1+Math.sin(i*3.1+y*1.4)*.28-(e.st==="warn"?.5:0),r?y*-.18*u:0),!r&&Math.floor(i*5+y)%2&&Nt.put(e.x+y*2.46,3.95,t-1.4,3.2,0,ot.setRGB(1,.5,.08))}if(r){Math.random()<n*26&&Qt(e.x+le(-2.2,2.2),le(2.6,5),e.off+10+le(1,5),"fire",1),Math.random()<n*11&&Qt(e.x+le(-1.6,1.6),5.5,e.off+10+4,"smoke",1),Math.random()<n*2.4&&Qt(e.x+le(-2,2),3.4,e.off+10+1.5,"spark",5);let y=.75+.25*Math.sin(i*13)*Math.sin(i*7.3);Nt.put(e.x,3.6,t-1,13*y,0,ot.setRGB(.75*y,.3*y,.07*y)),br.put(e.x,.05,t+2.5,11,0,ot.setRGB(.4*y,.16*y,.03*y),0,0,1,9);return}Math.random()<.35&&Qt(e.x+(Math.random()<.5?-1.9:1.9),7.2,e.off+10+5.6,"smoke",1),s>.5&&Math.random()<.2&&Qt(e.x+le(-2,2),3.5,e.off+10+2,"spark",2);for(let y of l.shots){let g=v=>{let T=kt(v/Math.max(4,e.off),0,1);return y.y+.5+(2.5-y.y)*T+2.3*Math.sin(T*Math.PI)},m=g(y.d);he("babelutte",y.x,m,-(10+y.d),2.2,Math.sin(y.t*9)*.7,null,y.t*11,0),Nt.put(y.x,m,-(10+y.d)+.4,5,0,ot.setRGB(.62,.5,.3));for(let v=1;v<5;v++)y.d-v*.9>3&&Nt.put(y.x,g(y.d-v*.9),-(10+y.d-v*.9),2.6-v*.4,0,ot.setRGB(.4-v*.07,.32-v*.06,.18-v*.035))}}var k1={titine:{c:[1.95,-1],e:[-.8,1.55,-1.72],g:[-1.3,-1.6],h:-2.45},camion:{c:[2.03,-2.5],e:[-.93,1.5,-2.1],g:[-1.36,-2],h:-2.95},break:{c:[1.9,-1.1],e:[-.82,1.5,-1.8],g:[-1.34,-1.7],h:-2.55},cuistax:{c:[1.98,-1.2],e:[-.78,1.3,-1.7],g:[-1.2,-1.6],h:0},tracteur:{c:[2.4,-1],e:[-1,1.44,-.75],g:[-1.5,-.65],h:0},roadstar:{c:[1.28,-.85],e:[-.84,1.16,-1.75],g:[-1.3,-1.65],h:0}},Bl=[],Op=[],$r=[0,1,0],Zi=(n,e,t)=>{let i=kt((n-e)/t,0,1);return i*i*(3-2*i)},Qh=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t);function YS(n){let e=l.fin,t=e.t,i=l.player,s=k1[Ye.vehicle],r=1.06,a=e.yaw,o=Math.cos(a),c=Math.sin(a),u=i.x,f=-12,p=e.v/e.v0,d=i.lift*5.4,h=(Ie,ge,We)=>{let mt=We*r+2,ne=Ie*r;return[u+ne*o+mt*c,ge*r,f-ne*c+mt*o]},x=h(0,0,0),y=Math.sin(kt((t-.15)/2.4,0,1)*Math.PI)*.085+(t>2.2?Math.exp(-(t-2.2)*5)*Math.sin((t-2.2)*22)*.03:0)-.025*Zi(t,2.6,.3)*(1-Zi(t,3.1,.3));he("p_"+Ye.vehicle,x[0],d,x[2],r,a,Ye.paint,0,y);let g=h(0,s.c[0],s.c[1]);if(he("canon",g[0],g[1]+d,g[2],1,a,null,0,y),xr.put(u,.035,f,3.1,a,null,0,0,1,5.2),Ye.lights>.15)for(let Ie of[-1,1]){let ge=h(Ie*.62,.68,-3.45);Nt.put(ge[0],ge[1],ge[2],2.6*Ye.lights,0,ot.setRGB(.9,.82,.6))}if(e.v>2.5&&t>.3)for(let Ie=0;Ie<4;Ie++){let ge=h(Ie%2?.74:-.74,0,Ie<2?-.7:-2.8),We={x:ge[0],s:l.pos-ge[2]},mt=Op[Ie];if(mt){let ne=We.x-mt.x,oe=We.s-mt.s,ue=Math.hypot(ne,oe);if(ue<.4)continue;ue<6&&(Bl.push({x:mt.x,s:mt.s,a:Math.atan2(-ne,oe),l:ue+.05}),Bl.length>256&&Bl.shift())}Op[Ie]=We}for(let Ie of Bl)he("trace",Ie.x,.024,Li(Ie.s),1,Ie.a,null,0,0,1,Ie.l);if(t<2.5)return;let m=Zi(t,2.62,.6),v=Zi(t,3.05,.5),T=Zi(t,3.4,.5),b=Zi(t,3.85,.4),M=Zi(t,2.42,.22)-Zi(t,3.28,.14);if(s.h&&t<3.5){let Ie=h(-.955,0,s.h);he("portiere",Ie[0],0,Ie[2],r,a-M*1.15,Ye.paint)}let E=t<5?0:(t-5)%5/5,C=E<.07?E/.07:E<.27?1:E<.36?1-(E-.27)/.09:0,_=C*C*(3-2*C),R=Math.sin(t*1.7)*.006,P=h(-.2+(s.g[0]+.2)*m,0,s.g[1]),L=1.12,O=.6+.4*m,G=1.05+(.16-1.05)*v,D=.12*T,U=Math.cos(D),q=Math.sin(D),V=Math.cos(G),Q=Math.sin(G),Y=(Ie,ge,We)=>{Ie*=L,ge=(ge+R)*L*O,We*=L;let mt=Ie*U-ge*q,ne=Ie*q+ge*U;return[P[0]+mt*V+We*Q,ne,P[2]-mt*Q+We*V]};he("baraki",P[0],R,P[2],L,G,null,0,D,L*O),xr.put(P[0],.036,P[2],1.5,0,null,0,0,1,1.3);let ee=Y(0,1.42,0);he("barakihead",ee[0],ee[1],ee[2],L,G+(1-_)*Math.sin(t*.8)*.3*T,null,-.42*_+(1-_)*Math.sin(t*1.1)*.05,D*.4);let te=Qh(Y(-.38,1.06,.02),h(s.e[0],s.e[1],s.e[2]),T),Oe=Qh(Y(-.34,.8,.12),h(s.e[0]+.3,s.e[1]+.05,s.e[2]-.12),T);pr(Y(-.29,1.33,0),te),pr(te,Oe);let Ne=[.36,.82,.16],yt=[.2,1.1,.36],bt=[.04,1.48,.31],dt=Qh(Qh(Ne,yt,b),bt,_),Z=t>4.05&&t<4.3?Math.sin(t*90)*.012:0,se=Y(dt[0]+Z,dt[1],dt[2]),ye=Y((.29+dt[0])/2+.15,(1.33+dt[1])/2-.1-.05*_,dt[2]/2+.02);pr(Y(.29,1.33,0),ye),pr(ye,se),$r=Y(dt[0]+Z,dt[1]-.06,dt[2]+.05),he("can",$r[0],$r[1],$r[2],1.15,G,null,-1.35*_)}function jS(n,e){let t=l.player,i="p_"+Ye.vehicle;l.mode==="dying"?Jh=Math.min(1,Jh+n*1.4):Jh=0;let s=t.inv>0&&l.star<=0&&Math.floor(ct*14)%2===0&&l.mode==="play",r=t.lift*5.4+Math.sin(ct*4)*.16*t.lift,a=Math.sin(kt(t.hop,0,1)*Math.PI)*.75,o=l.mode==="play"||l.mode==="title"?Math.sin(ct*47)*.012+Math.sin(ct*13.3)*.012:0,c=-kt((t.vx||0)*.026,-.36,.36)+Jh*1.9+(l.lock>0?Math.sin(ct*16)*.4*l.lock:0),u=kt((t.vx||0)*.012,-.17,.17),f=-t.lift*.1+a*.18+(l.drag>0?-.05*l.drag:0);s||he(i,t.x,r+a+o+(Ye.vehicle==="cuistax"?.04:0),-10,1.06,c,l.star>0?ot.setHSL(.125,1,.58+.16*Math.sin(ct*19)).clone():Ye.paint,f,u);let p=1-t.lift*.55;if(xr.put(t.x,.035,-10-1.8,3*p,c,null,0,0,1,5*p),e)return;if(!s&&(Us(t.x,-10+.1,Ye.vehicle==="titine"?.6:.7,.74+r+a,!1,l.drag>.2||(l.brakeT||0)>0),t.lift>.1))for(let h of[-1,1])Nt.put(t.x+h*.42,.5+r,-10+.5,2.4+Math.random()*.9,0,ot.setRGB(1.3,.6,.2)),Nt.put(t.x+h*.42,.3+r,-10+1.3,1.6+Math.random(),0,ot.setRGB(.9,.3,.1)),Math.random()<n*30&&Qt(t.x+h*.42,.3+r,9,"spark",1);let d=l.boss;if(d&&!s){let h=k1[Ye.vehicle].c,x=kt((d.t-.35)/.45,0,1),y=x<1?x*(1+.5*Math.sin(x*Math.PI)):1;if(y>0&&he("canon",t.x,r+a+o+h[0]*1.06,-10+h[1]*1.06+l.recul*.24,y,c,null,f+l.recul*.07,u),l.recul>.45){let g=l.recul;Nt.put(t.x,r+h[0]*1.06+.8,-10+h[1]*1.06-1.5,4*g,0,ot.setRGB(1.2*g,.8*g,.3*g))}}WS(n,t.x,r),(l.mayo>0||l.ravito)&&Nt.put(t.x,1+r,-10-1.4,8.5,0,ot.setRGB(.42,.38,.2)),l.gear===2&&l.mode==="play"&&!l.fly&&Math.random()<n*8&&Qt(t.x+le(-.6,.6),.15,10-.5,Yt.wet?"spray":"dust",1)}Et("theme",Yp);Et("burst",Qt);Et("hen",(n,e)=>{Vl.push({x:n,z:-e,t:0}),Qt(n,1,e,"feather",22)});Et("odin",()=>{let n=l.player.x;for(let e=0;e<9;e++)Jl(n+le(-11,11),0,-10-le(0,26),le(24,36),le(5,8),le(-.15,.15),.24);Qt(n,1.5,12,"gold",40)});Et("strike",(n,e)=>{Jl(n,0,-e,18,5,le(-.12,.12),.24),Jl(n,0,-e,15,4,le(-.3,.3),.16)});Et("boum",(n,e,t,i)=>Wl.push({x:n,y:e,z:-t,k:i,t:0}));Et("mousse",()=>Qt($r[0],$r[1]+.16,-$r[2],"mousse",26));Et("reset",()=>{Wl.length=0,Bl.length=Op.length=0,no.length=0,gr.length=0,Vl.length=0,Tn.x=0});Et("dying",()=>{Qt(l.player.x,1.2,12,"smoke",24),Qt(l.player.x,1.2,12,"glass",24)});Et("checkpoint",()=>{Qt(-4,7,24,"confetti",24),Qt(4,7,24,"confetti",24)});function ZS(n,e=192,t={}){let i=new Ia,s=Ap(n);s.computeBoundingBox();let r=s.boundingBox,a=r.getCenter(new N),o=r.getSize(new N),c=new Pa(s,ql,1);c.setMatrixAt(0,new Ct().makeRotationY(t.ry===void 0?.6:t.ry).multiply(new Ct().makeTranslation(-a.x,-a.y,-a.z))),c.setColorAt(0,new et(t.color||"#ffffff")),c.frustumCulled=!1,i.add(c),i.add(new Fa("#ffffff","#9a8f86",2.4));let u=new Oa("#fff4de",3);u.position.set(-2,4,4),i.add(u);let f=(t.r||.5*Math.hypot(o.x,o.y,o.z))*1.02,p=new Ks(-f,f,f,-f,.1,100),d=t.el===void 0?.32:t.el;p.position.set(0,Math.sin(d)*30,Math.cos(d)*30);let h=[ui.w,Ji.value.y,Ji.value.w,{...ui}];Object.assign(ui,{x:0,y:0,z:0,w:0});let x={...mr};Object.assign(mr,{x:1,y:1,z:1}),c.position.z=-10,p.position.z+=-10,p.lookAt(0,0,-10),Ji.value.y=0,Ji.value.w=0;let y=to.value.clone();to.value.set(-.4,.7,.5).normalize();let g=Qa.value.clone(),m=eo.value.clone();Qa.value.set("#bcd9f2"),eo.value.set("#6b6258");let v=bn,T=vn;jt.setPixelRatio(1),jt.setSize(e,e,!1),jt.setClearColor(0,0);let b=document.createElement("canvas");b.width=b.height=e;let M=new Wn(e,e,{samples:4});jt.setRenderTarget(M),jt.clear(),jt.render(i,p);let E=new Uint8Array(e*e*4);jt.readRenderTargetPixels(M,0,0,e,e,E),jt.setRenderTarget(null),M.dispose();let C=new ImageData(e,e),_=R=>(R=R/255*1.02,255*(R<=.0031308?R*12.92:1.055*Math.pow(R,1/2.4)-.055));for(let R=0;R<e;R++)for(let P=0;P<e;P++){let L=(R*e+P)*4,O=((e-1-R)*e+P)*4,G=E[O+3];for(let D=0;D<3;D++)C.data[L+D]=_(G?Math.min(255,E[O+D]*255/G):0);C.data[L+3]=G}return b.getContext("2d").putImageData(C,0,0),Object.assign(ui,h[3]),Object.assign(mr,x),Ji.value.y=h[1],Ji.value.w=h[2],to.value.copy(y),Qa.value.copy(g),eo.value.copy(m),bn=v,vn=T,io(),b}var JS={get cam(){return Pt},get R3(){return jt},camS:Tn,parts:gr,get info(){return{lvlQ:Fn,dpr:Lp,calls:jt.info.render.calls,tris:jt.info.render.triangles}}},Dl=new N;function Jp(n,e,t){if(!jt)return[0,0];let i=t-l.pos-10;return Dl.set(n,e,-(t-l.pos)),Dl.x+=Bp*(Math.sin(ui.x+i*Yr)-Math.sin(ui.x)-i*Yr*mr.x),Dl.project(Pt),[(Dl.x*.5+.5)*bn,(-Dl.y*.5+.5)*vn]}var Kp=()=>Yt.g,Qp=()=>Qr[l.theme].grass;var Lm={};cc(Lm,{L:()=>B,MAIL:()=>tx,SITE:()=>nx,VERSION:()=>ex,WHO:()=>um,applyCar:()=>rc,brP:()=>gE,dev:()=>xE,hudShot:()=>mE,loop:()=>Im,opaque:()=>rE,pause:()=>Er,preload:()=>fx,setLang:()=>Mf,start:()=>Pm,step:()=>bx,toast:()=>fi});var uf={};cc(uf,{D:()=>rn,cansOpen:()=>Kl,endlessOpen:()=>cf,load:()=>tm,nStars:()=>lf,open:()=>xs,save:()=>Nn,starKey:()=>of,starsOf:()=>gs,totalStars:()=>Ql,wipe:()=>nm});var F1="br2",em=()=>({v:2,lang:null,music:.7,sound:.9,vib:!0,quality:"auto",calm:!1,buttons:!1,tut:!1,cubs:0,best:0,bestEndless:0,stars:{},score:{},cars:["titine"],car:"titine",paint:{},folk:[],words:[],seenStorm:!1,cans:0}),rn=em();function tm(){try{let n=JSON.parse(localStorage.getItem(F1)||"null");n&&n.v===2?rn={...em(),...n}:(rn.best=+(localStorage.getItem("br_best")||0)||0,localStorage.getItem("br_vib")==="0"&&(rn.vib=!1))}catch{}Si.some(n=>n.id===rn.car)||(rn.car="titine"),Kl()&&!rn.cansGift&&(rn.cansGift=!0,rn.cans=Math.max(rn.cans,tn.cadeau))}function Nn(){try{localStorage.setItem(F1,JSON.stringify(rn))}catch{}}function nm(){let n={lang:rn.lang,music:rn.music,sound:rn.sound,vib:rn.vib,quality:rn.quality,calm:rn.calm,buttons:rn.buttons};rn={...em(),...n},Nn()}var Kl=()=>rn.cars.includes(tn.avec),of=(n,e)=>e+"-"+n,gs=(n,e)=>rn.stars[of(n,e)]||[0,0,0],lf=n=>n[0]+n[1]+n[2],Ql=()=>Object.values(rn.stars).reduce((n,e)=>n+lf(e),0),xs=(n,e)=>e===0?n===0||gs(n-1,0)[0]>0:gs(Bn.length-1,0)[0]>0&&(n===0||gs(n-1,1)[0]>0),cf=()=>gs(2,0)[0]>0;var hf={route:60,boss:21.3333,kermesse:18.9474,accueil:30},At,ec,ff,ro,Zr,so,df={},vr=null,am=null,pf,ao={m:.7,f:.9},B1=1,ft={},O1=0,im=0;function yr(){if(!At){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;At=new n({latencyHint:"interactive"}),KS()}At.state!=="running"&&At.resume().catch(()=>{})}function lm(){At&&At.suspend().catch(()=>{})}function mf(){At&&At.resume().catch(()=>{})}function tc(n,e){if(ao={m:n,f:e},!At)return;let t=At.currentTime;ff.gain.setTargetAtTime(n*n*.5*B1,t,.08),ro.gain.setTargetAtTime(e*e*.9,t,.05),Zr.gain.setTargetAtTime(e*e*.9,t,.05)}function _r(n){B1=n?.4:1,At&&(tc(ao.m,ao.f),so.frequency.setTargetAtTime(n?700:19e3,At.currentTime,.12))}function KS(){let n=At,e=n.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=6,e.connect(n.destination),ec=n.createGain(),ec.connect(e),so=n.createBiquadFilter(),so.type="lowpass",so.frequency.value=19e3,so.connect(ec),ff=n.createGain(),ff.connect(so),ro=n.createGain(),ro.connect(ec),Zr=n.createGain(),Zr.connect(ec),tc(ao.m,ao.f),pf=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let t=pf.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1;tE();for(let i of["accueil","route","gagne","perdu","kermesse","boss"])QS(i);document.addEventListener("visibilitychange",()=>document.hidden?lm():mf())}async function QS(n){try{let e=await fetch("audio/"+n+".mp3"),t=await e.arrayBuffer();df[n]=await At.decodeAudioData(t),am===n&&yn(n,!0)}catch{}}function yn(n,e){if(am===n&&!e||(am=n,!At))return;let t=At.currentTime;if(vr&&(vr.n!==n||!n)){let r=vr;vr=null,r.g.gain.cancelScheduledValues(t),r.g.gain.setTargetAtTime(0,t,.16),r.s.stop(t+1.2)}if(!n||!df[n]||vr)return;let i=At.createBufferSource(),s=At.createGain();i.buffer=df[n],hf[n]&&(i.loop=!0,i.loopStart=.3,i.loopEnd=.3+hf[n]),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(1,t+(hf[n]?.5:.03)),i.connect(s).connect(ff),i.start(t,hf[n]?.3:0),vr={n,s:i,g:s}}function De(n,e,t={}){let i=At.currentTime+(t.t||0),s=At.createOscillator(),r=At.createGain();s.type=t.type||"sine",s.frequency.setValueAtTime(n,i),t.to&&s.frequency.exponentialRampToValueAtTime(t.to,i+e*(t.k||1));let a=t.v===void 0?.3:t.v;r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(a,i+(t.a||.005)),t.hold&&r.gain.setValueAtTime(a,i+e*.7),r.gain.exponentialRampToValueAtTime(1e-4,i+e);let o=s;if(t.lp){let c=At.createBiquadFilter();c.type="lowpass",c.frequency.value=t.lp,o.connect(c),o=c}if(o.connect(r),t.pan&&At.createStereoPanner){let c=At.createStereoPanner();c.pan.value=t.pan,r.connect(c).connect(ro)}else r.connect(ro);return s.start(i),s.stop(i+e+.05),s}function ht(n,e={}){let t=At.currentTime+(e.t||0),i=At.createBufferSource(),s=At.createGain(),r=At.createBiquadFilter();i.buffer=pf,i.loop=!0,r.type=e.type||"bandpass",r.Q.value=e.q||.8,r.frequency.setValueAtTime(e.f||1e3,t),e.to&&r.frequency.exponentialRampToValueAtTime(e.to,t+n);let a=e.v===void 0?.3:e.v;s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(a,t+(e.a||.004)),s.gain.exponentialRampToValueAtTime(1e-4,t+n),i.connect(r).connect(s).connect(ro),i.start(t,Math.random()*1.5),i.stop(t+n+.05)}var eE=[0,2,4,7,9,12,14,16,19,21,24],om={coin(){let n=performance.now();im=n-O1<520?Math.min(im+1,10):0,O1=n;let e=587*Math.pow(2,eE[im]/12);De(e*.5,.07,{type:"triangle",v:.2,to:e}),De(e,.16,{v:.22,t:.03}),De(e*2,.1,{v:.07,t:.035})},power(){[0,4,7,12,16].forEach((n,e)=>De(523*Math.pow(2,n/12),.22,{type:"triangle",v:.2,t:e*.055})),ht(.35,{f:5e3,to:9e3,v:.05})},lane(n){if(ht(.13,{f:900,to:2200,v:.07,q:1.5}),n)for(let e=0;e<4;e++)ht(.03,{f:180,v:.35,t:.05+e*.045,q:2})},gear(n){ht(.05,{f:1400,v:.16}),De([150,200,260][n],.14,{type:"sawtooth",v:.1,to:[110,260,380][n],lp:900}),n===2&&ht(.4,{f:700,to:3200,v:.09,a:.08})},crash(n=1){ht(.5*n+.1,{f:900,to:220,v:.7*n,q:.5}),ht(.22,{f:3800,to:1600,v:.35*n,q:.7}),De(110,.34,{type:"square",to:38,v:.35*n,lp:600});for(let e=0;e<6;e++)De(1200+Math.random()*3200,.12,{type:"triangle",v:.05*n,t:.05+Math.random()*.3})},thump(n=1){De(130,.2,{to:42,v:.6*n}),ht(.09,{f:320,v:.4*n}),De(90,.16,{to:40,v:.35*n,t:.13}),n>=1&&om.hen()},hen(){[0,.11,.2].forEach((n,e)=>{De(620+e*90,.09,{type:"sawtooth",to:880+e*180,v:.16,t:n+.08,lp:2600})}),De(760,.42,{type:"sawtooth",to:1250,k:.35,v:.2,t:.36,lp:3e3}),De(1180,.2,{type:"sawtooth",to:620,v:.13,t:.62,lp:2600})},shield(){De(330,.3,{type:"triangle",to:990,v:.25}),ht(.35,{f:2600,v:.2,q:3}),[0,5,9].forEach((n,e)=>De(660*Math.pow(2,n/12),.3,{v:.12,t:.05+e*.05}))},storm(){ht(.9,{f:400,to:4200,v:.5,a:.15,q:.6});for(let n=0;n<12;n++)De(300+Math.random()*900,.1,{type:"square",v:.07,t:n*.05,lp:2e3});De(70,.7,{to:180,v:.4})},rocket(){ht(1.5,{f:260,to:1900,v:.5,a:.12,q:.5}),De(80,1.2,{type:"sawtooth",to:420,v:.18,lp:900})},land(){De(120,.22,{to:45,v:.5}),ht(.16,{f:700,v:.3}),ht(.3,{f:2400,v:.12,t:.05})},near(){ht(.22,{f:1500,to:4200,v:.16,q:1.2}),De(988,.1,{type:"triangle",v:.16,t:.03}),De(1480,.16,{type:"triangle",v:.16,t:.09})},mult(n){let e=440*Math.pow(2,n*2/12);[0,7,12].forEach((t,i)=>De(e*Math.pow(2,t/12),.2,{type:"square",v:.07,t:i*.06,lp:3200}))},checkpoint(){[0,4,7,12].forEach((n,e)=>{De(392*Math.pow(2,n/12),.3,{type:"sawtooth",v:.12,t:e*.08,lp:2400})}),ht(.8,{f:6e3,v:.06,t:.2})},good(){De(659,.12,{type:"triangle",v:.22}),De(988,.22,{type:"triangle",v:.22,t:.09})},bad(){De(220,.18,{type:"square",v:.14,lp:1200}),De(165,.3,{type:"square",v:.14,t:.14,lp:1e3})},radar(){De(1760,.06,{type:"square",v:.09,lp:4e3})},shutter(){ht(.03,{f:4500,v:.6}),ht(.05,{f:2500,v:.4,t:.07}),De(3e3,.3,{v:.05,to:6e3})},horn(){for(let n of[349,440])De(n,.45,{type:"sawtooth",v:.13,hold:1,lp:1800})},horn2(){for(let n of[0,.2,.4])for(let e of[415,523])De(e,.13,{type:"sawtooth",v:.13,t:n,hold:1,lp:2400})},lancer(){ht(.22,{f:900,to:2600,v:.3,q:.8})},cling(n){if(!n){De(1500,.07,{v:.1}),De(1150,.1,{v:.08,t:.07});return}De(2300,.13,{type:"triangle",to:1900,v:.26}),De(3700,.08,{v:.1}),ht(.05,{f:5200,v:.4}),ht(.35,{f:7e3,to:4200,v:.16,q:.6,t:.03})},flanc(){ht(.17,{f:1700,to:420,v:.5,q:.9}),De(150,.15,{type:"square",to:62,v:.24,lp:700}),De(1900+Math.random()*500,.1,{v:.07})},whoosh(){ht(.8,{f:300,to:1800,v:.35,a:.3,q:.8}),De(180,.8,{type:"sawtooth",to:90,v:.12,lp:900})},grease(){De(300,.2,{to:90,v:.3}),ht(.28,{f:700,to:260,v:.42,q:1.6,type:"lowpass"});for(let n=0;n<9;n++)ht(.05,{f:3200+Math.random()*3800,v:.13,t:.1+n*.055,q:3})},zap(n=1){ht(.09,{f:5200,to:2200,v:.16*n,q:1.2}),De(1900+Math.random()*900,.07,{type:"sawtooth",to:240,v:.05*n})},thunder(){ht(.12,{f:4200,to:1500,v:.55,q:.5}),ht(2.1,{f:420,to:55,v:.95,q:.5,type:"lowpass",a:.03}),De(74,1.5,{to:30,v:.5});for(let n=0;n<6;n++)ht(.3,{f:300,to:80,v:.4,t:.25+n*.2,type:"lowpass"});[0,7,12].forEach(n=>De(147*Math.pow(2,n/12),1.3,{type:"sawtooth",v:.07,a:.05,hold:1,lp:1500}))},boar(){for(let n=0;n<3;n++)De(120+n*12,.15,{type:"sawtooth",to:70,v:.35,t:n*.17,lp:620})},skid(){ht(.6,{f:2600,to:1500,v:.24,q:6}),De(1500,.5,{type:"sawtooth",to:900,v:.05})},smash(){ht(.25,{f:1400,to:400,v:.4}),De(200,.15,{type:"square",to:70,v:.2,lp:900}),De(1320,.15,{type:"triangle",v:.12})},sprint(){[0,0,7].forEach((n,e)=>De(523*Math.pow(2,n/12),e===2?.4:.12,{type:"sawtooth",v:.14,t:e*.14,lp:2600}))},beep(){De(1100,.11,{type:"square",v:.14,lp:3e3})},drop(){De(500,.16,{to:140,v:.18})},bosshit(){De(170,.4,{type:"square",to:60,v:.35,lp:900}),ht(.35,{f:1800,to:500,v:.4});for(let n of[523,1174,1700])De(n,.4,{type:"triangle",v:.09})},canon(){De(210,.16,{to:62,v:.5}),ht(.1,{f:900,to:300,v:.42,q:.7}),De(620,.09,{type:"triangle",to:1240,v:.1,t:.02})},derape(){ht(2,{f:2700,to:1300,v:.34,q:7,a:.05}),ht(1.9,{f:900,to:500,v:.2,q:2,a:.1}),De(1650,1.8,{type:"sawtooth",to:820,v:.055,a:.08})},porte(n){ht(.07,{f:n?420:1500,v:n?.6:.3}),De(n?120:340,.12,{to:n?55:220,v:n?.5:.16}),n||De(700,.25,{type:"sawtooth",to:980,v:.03,t:.05,lp:1800})},canette(){ht(.03,{f:3800,v:.6}),De(1500,.04,{type:"square",to:2600,v:.12}),ht(.85,{f:7200,to:4200,v:.42,q:.6,t:.04,a:.01}),ht(.3,{f:2600,to:1200,v:.16,t:.05})},glou(){for(let n=0;n<4;n++)De(230+n*18,.13,{to:420+n*22,v:.24,t:n*.2})},bossroar(){De(70,1.5,{type:"sawtooth",to:48,v:.5,a:.1,lp:500}),De(93,1.5,{type:"square",to:60,v:.25,a:.15,lp:420}),ht(1.4,{f:240,v:.4,a:.2});for(let n of[0,.5,1])De(1e3,.22,{type:"square",v:.07,t:n,lp:3e3})},boom(n=1){n=Math.min(1.2,n),ht(1.6,{f:500,to:60,v:.9*n,q:.4,type:"lowpass"}),De(90,1.1,{to:28,v:.7*n});for(let e=0;e<10;e++)De(700+Math.random()*2600,.3,{type:"triangle",v:.05,t:.1+Math.random()*.9})},siren(){},star(){De(1047,.1,{type:"triangle",v:.2}),De(1568,.35,{type:"triangle",v:.24,t:.08}),ht(.4,{f:7e3,v:.08,t:.05})},tap(){ht(.03,{f:2200,v:.14}),De(740,.05,{type:"triangle",v:.1})},buy(){[0,4,7,11,12].forEach((n,e)=>De(523*Math.pow(2,n/12),.25,{type:"triangle",v:.18,t:e*.07})),ht(.12,{f:6e3,v:.2}),ht(.12,{f:7500,v:.2,t:.1})},no(){De(196,.2,{type:"square",v:.13,lp:900})},bell(){for(let n of[0,.16])De(2093,.4,{v:.14,t:n}),De(4186*1.01,.25,{v:.05,t:n})}};function en(n,e){!At||At.state!=="running"||ao.f<=0||!om[n]||om[n](e)}function tE(){let n=At,e=(r,a,o)=>{let c=n.createOscillator();return c.type=r,c.frequency.value=a,c.connect(o),c.start(),c},t=(r,a)=>{let o=n.createGain();return o.gain.value=r,o.connect(a),o},i=(r,a,o,c)=>{let u=n.createBiquadFilter();return u.type=r,u.frequency.value=a,u.Q.value=o,u.connect(c),u};ft.g=t(0,Zr),ft.lp=i("lowpass",420,1.2,ft.g),ft.am=t(.6,ft.lp),ft.o1=e("sawtooth",50,ft.am),ft.g2=t(.45,ft.lp),ft.o2=e("square",25,ft.g2),ft.lfoG=t(.35,ft.am.gain),ft.lfo=e("sine",25,ft.lfoG),ft.wg=t(0,Zr),ft.wo=e("sine",600,ft.wg);let s=(r,a,o)=>{let c=t(0,Zr),u=i(o,r,a,c),f=n.createBufferSource();return f.buffer=pf,f.loop=!0,f.connect(u),f.start(),{g:c,b:u}};ft.road=s(500,.5,"lowpass"),ft.rain=s(3200,.4,"bandpass"),ft.jet=s(700,.5,"lowpass"),ft.sg=t(0,Zr),ft.slp=i("lowpass",1800,.7,ft.sg),ft.so=e("triangle",440,t(.8,ft.slp)),ft.so2=e("square",440,t(.14,ft.slp))}var z1={titine:[46,1,420],camion:[36,1.1,380],break:[42,.9,400],cuistax:[0,0,0],tracteur:[24,1.5,300],roadstar:[0,0,0]},sm=3,rm=0;function G1(n,e,t,i){if(!At||At.state!=="running")return;let s=At.currentTime,r=n.mode==="play",a=r?wi()/30:0,o=(x,y,g=.06)=>x.setTargetAtTime(y,s,g),[c,u,f]=z1[t]||z1.titine,p=n.fly>0,d=c*(1+a*.95+[0,.18,.45][n.gear||0])*(1+Math.min(.12,Math.abs(n.player.vx||0)*.01));o(ft.g.gain,r&&u&&!p?.085*u:0,.1),c&&(o(ft.o1.frequency,d),o(ft.o2.frequency,d/2),o(ft.lfo.frequency,d/2),o(ft.lp.frequency,f+a*420+(n.gear===2?260:0))),o(ft.wg.gain,r&&t==="roadstar"&&!p?.022:0,.1),o(ft.wo.frequency,380+a*620),o(ft.road.g.gain,r&&!p?.03+.045*a:0,.1),o(ft.road.b.frequency,260+a*420+(n.player.lane===3?700:0)),o(ft.rain.g.gain,i&&(r||n.mode==="title")&&!n.tunnel?.035:0,.3),o(ft.jet.g.gain,p&&r?.3:0,.1),o(ft.jet.b.frequency,p?900:300);let h=r&&n.amb;if(h){let x=h.warn>0?14+h.warn*22:Math.abs(h.s-n.pos-10);o(ft.sg.gain,.16/(1+x*x*.0022),.08);let y=Math.floor(n.t/.55)%2,g=h.passed?.93:1.05;o(ft.so.frequency,(y?587:440)*g,.012),o(ft.so2.frequency,(y?587:440)*g,.012)}else o(ft.sg.gain,0,.15);r&&n.star>0&&(rm-=e,rm<=0&&(rm=.12+Math.random()*.3,en("zap",.6+Math.random()*.6))),r&&t==="cuistax"&&(sm-=e,sm<=0&&(sm=5+Math.random()*7,en("bell")))}Et("sfx",en);Et("boss",n=>{n==="start"&&en("bossroar")});Et("dying",()=>{en("crash",1)});Et("strike",()=>en("zap",2));var H1=()=>At?{ctx:At.state,musiques:Object.keys(df),en_cours:vr&&vr.n}:null;var gf={code:"fr",label:"Fran\xE7ais",ui:{canStock:"{n} canettes",canPrice:"13 centimes pi\xE8ce",canEmpty:"Plus de canettes ! Au garage, rayon cuistax",canFull:"Le coffre est plein",canNew:"Canettes d\xE9bloqu\xE9es : six pour commencer",tagline:"Survis aux autoroutes belges",play:"Jouer",cont:"Continuer",map:"\xC9tapes",garage:"Garage",album:"Album",settings:"R\xE9glages",back:"Retour",close:"Fermer",ok:"Compris",pause:"Pause sur l\u2019aire",resume:"Reprendre la route",restart:"Recommencer",quit:"Quitter vers les \xE9tapes",next:"\xC9tape suivante",again:"Rejouer",toMap:"Voir les \xE9tapes",bonusGo:"Vers le bonus",home:"Accueil",score:"Score",best:"Record",cub:"Cuberdons",stars:"\xC9toiles",distance:"Distance",newBest:"Nouveau record !",earned:"Gagn\xE9",total:"Total",near:"Ric-rac",crash:"Accrochages",over:"En panne !",overSub:"La d\xE9panneuse arrive. Dans deux heures.",contFree:"R\xE9parer et continuer",contOnce:"Une fois par \xE9tape",giveUp:"Rentrer en train",done:"\xC9tape boucl\xE9e !",border:"Fronti\xE8re franchie !",bonusDone:"Bonus termin\xE9 !",final:"Tu as travers\xE9 la Belgique !",finalSub:"Et la voiture roule encore. Le Tour 2 est ouvert : m\xEAmes routes, moins de piti\xE9.",locked:"Bloqu\xE9",needStage:"Termine l\u2019\xE9tape pr\xE9c\xE9dente",needEndless:"Termine l\u2019\xE9tape 3 pour l\u2019ouvrir",endless:"Ring sans fin",endlessSub:"Roule jusqu\u2019\xE0 la panne. Un tunnel m\xE8ne d\u2019une r\xE9gion \xE0 l\u2019autre.",tour1:"Tour 1",tour2:"Tour 2",tour2Lock:"Termine les six \xE9tapes du Tour 1",stage:"\xC9tape",region:"R\xE9gion",buy:"Acheter",use:"Conduire",used:"Au volant",color:"Couleur",missing:"Il te manque {n} cuberdons",notEnough:"Pas assez de cuberdons",albumFolk:"Folklore",albumWords:"Lexique belge",folkHint:"\xC0 croiser sur un pont",wordHint:"Mot \xE0 d\xE9couvrir",newWord:"Nouveau mot",newFolk:"Ajout\xE9 \xE0 l\u2019album",newCar:"Au garage !",language:"Langue",music:"Musique",sounds:"Bruitages",vibration:"Vibrations",quality:"Image",qAuto:"Auto",qLow:"L\xE9g\xE8re",qMedium:"Moyenne",qHigh:"Belle",calm:"Effets doux",calmSub:"Moins de secousses et pas de flash",buttons:"Boutons \xE0 l\u2019\xE9cran",buttonsSub:"En plus des gliss\xE9s",tutorial:"Revoir le tutoriel",reset:"Effacer ma progression",resetAsk:"Tout effacer ? \xC9toiles, garage et album repartent \xE0 z\xE9ro.",yes:"Oui, effacer",no:"Non",on:"Oui",off:"Non",about:"\xC0 propos",privacy:"Confidentialit\xE9",editor:"\xC9diteur et contact",country:"Belgique",creditsT:"Cr\xE9dits",privacyLink:"Lire la politique compl\xE8te",version:"Version",aboutText:"Belgian Roads est un jeu humoristique et ind\xE9pendant. Il n\u2019est li\xE9 \xE0 aucune administration, aucune marque et aucune ville. Les travaux, eux, sont malheureusement r\xE9els.",credits:"Id\xE9e, musique et direction : {who}. Programmation et mod\xE8les 3D : Claude (Anthropic). Police Overpass, sous licence SIL OFL. Moteur three.js, sous licence MIT. Banque de sons FluidR3, sous licence MIT.",privacyText:"Le jeu ne collecte aucune donn\xE9e. Pas de compte, pas de publicit\xE9, pas de suivi. Ta progression reste sur cet appareil.",howto:"Mode d\u2019emploi",objects:"\xC0 ramasser",dangers:"\xC0 \xE9viter",beer:"Au volant, c\u2019est z\xE9ro alcool. Lui, il ne conduit pas.",storm:"Temp\xEAte de frites",rocket:"Fus\xE9e",swipe:"Glisse sur l\u2019\xE9cran",loading:"On sort la voiture du garage\u2026",webgl:"Ton appareil ne peut pas afficher la 3D du jeu.",kmh:"km/h",gears:["P\xE9p\xE8re","Normal","\xC0 fond"],mirror:"R\xE9tro",stars3:"Trois \xE9toiles !",bonusEarn:"{n} {item} ramass\xE9s",leg:"R\xE9gion {n}",shake:"",resumeIn:"Pr\xEAt ?"},tut:{right:"Glisse vers la droite pour changer de bande",left:"Et vers la gauche",up:"Glisse vers le haut pour acc\xE9l\xE9rer",down:"Et vers le bas pour ralentir",cub:"Ramasse les cuberdons : c\u2019est ta monnaie",done:"C\u2019est tout ! Bonne route, et courage."},levels:{bxl:{name:"Le Ring de Bruxelles",from:"Bruxelles",to:"Ring Ouest",mid:["Zaventem","Uccle"],sub:"Aube sur la capitale"},mons:{name:"Plein soleil sur le Hainaut",from:"Ring",to:"Mons",mid:["Hal","Soignies"],sub:"Des travaux et des g\xE9ants"},val:{name:"Cap sur la France",from:"Mons",to:"Valenciennes",mid:["Saint-Ghislain","Qui\xE9vrain"],sub:"Heure dor\xE9e, fronti\xE8re au bout"},liege:{name:"La drache de Li\xE8ge",from:"Li\xE8ge",to:"Aix-la-Chapelle",mid:["Herstal","Welkenraedt"],sub:"Essuie-glaces en vitesse max"},ard:{name:"Nuit d\u2019Ardenne",from:"Namur",to:"Arlon",mid:["Marche-en-Famenne","Neufch\xE2teau"],sub:"Sangliers, verglas, brouillard"},anv:{name:"Le Chantier \xC9ternel",from:"Anvers",to:"Breda",mid:["Brecht","Meer"],sub:"Il t\u2019attend avant la fronti\xE8re"},ring:{name:"Ring sans fin",to:"nulle part"}},bonus:{fr:{name:"P\xE9ages de France",sub:"Prends la barri\xE8re verte, ramasse les croissants",item:"croissants"},de:{name:"Autobahn sans limite",sub:"300 km/h, et un max de bretzels",item:"bretzels"},lux:{name:"Le plein au Luxembourg",sub:"Ramasse les jerrycans avant la pompe",item:"jerrycans"},nl:{name:"Piste cyclable hollandaise",sub:"\xC9vite les v\xE9los, ramasse les stroopwafels",item:"stroopwafels"}},obj:{finish:"Arriver au bout",cub:"Ramasser {n} cuberdons",crash:["Aucun accrochage","1 accrochage maximum","2 accrochages maximum"],amb:"Laisser passer {n} ambulances",holes:"\xC9viter tous les nids-de-poule",near:"R\xE9ussir {n} ric-rac",flash:"Ne pas se faire flasher",fast:"Rouler {n} m \xE0 fond",mult:"Atteindre le multiplicateur \xD7{n}"},veh:{titine:{n:"La Titine",d:"Trois couches de peinture, z\xE9ro airbag, un c\u0153ur \xE9norme.",p:"Fiable. Enfin, presque."},camion:{n:"La friterie ambulante",d:"Elle sent bon \xE0 deux kilom\xE8tres.",p:"Part avec un cornet et en trouve plus"},break:{n:"Le break des vacances",d:"La c\xF4te, le chien, et trop de valises.",p:"Une vie de plus"},cuistax:{n:"Le cuistax",d:"Emprunt\xE9 \xE0 la digue. On le rendra lundi.",p:"Attire les cuberdons et d\xE9bloque les canettes"},tracteur:{n:"Le tracteur du tonton",d:"Il roule partout, surtout o\xF9 il ne faut pas.",p:"Insensible aux nids-de-poule"},roadstar:{n:"La Roadstar",d:"Un cabriolet avec des fus\xE9es. Pourquoi pas.",p:"Part avec une fus\xE9e, vole plus longtemps"}},items:{cub:["Cuberdon","La monnaie du jeu"],frite:["Cornet de frites","Un bouclier. \xC0 trois : temp\xEAte !"],roadstar:["Fus\xE9e","S\u2019envole au-dessus du trafic"],gaufre:["Gaufre","Des points, avec de la chantilly"],praline:["Praline","Mode ODIN : cinq secondes invincible"],speculoos:["Speculoos","Ralentit le temps jusqu\u2019au prochain choc"],pistolet:["Pistolet fourr\xE9","Rend une vie"],mayo:["Mayonnaise","Attire tout jusqu\u2019au prochain choc"],canette:["Canette","S\u2019ach\xE8te au garage avec le cuistax. Une fait fuir une voiture, trois un camion"],graisse:["Graisse de friture","L\xE2che-la quand un chauffard te colle : il part dans le d\xE9cor"]},dangers:{hole:["Nid-de-poule","Attention \xE0 la poule"],amb:["Ambulance","Quitte la bande \xE9clair\xE9e en bleu"],cam:["Radar","L\xE8ve le pied avant de le passer"],bau:["Bande d\u2019arr\xEAt d\u2019urgence","Trois secondes, pas plus"],speeder:["Chauffard","Ses phares montrent la bande o\xF9 il va passer"],insere:["Entr\xE9e d\u2019autoroute","La bande orange montre o\xF9 il va se rabattre"],works:["Travaux","Depuis 1997"]},folk:{manneken:{n:"Manneken-Pis",m:"Manneken-Pis sur le pont !",d:"Le plus petit et le plus c\xE9l\xE8bre des Bruxellois. Il poss\xE8de plus de mille costumes et n\u2019en porte aucun la plupart du temps."},gilles:{n:"Les Gilles de Binche",m:"Les Gilles de Binche !",d:"Au carnaval, ils lancent des oranges \xE0 la foule. Les relancer porte malheur, et \xE7a ne se fait pas."},giants:{n:"Les g\xE9ants d\u2019Ath",m:"Les g\xE9ants d\u2019Ath !",d:"Goliath se marie chaque ann\xE9e au mois d\u2019ao\xFBt. Il combat David le m\xEAme jour. Une journ\xE9e charg\xE9e."},dragon:{n:"Le Doudou de Mons",m:"Le Doudou est sorti !",d:"Saint Georges affronte le dragon sur la Grand-Place. Un crin de sa queue porte bonheur toute l\u2019ann\xE9e."},tchantches:{n:"Tchantch\xE8s",m:"Tchantch\xE8s te salue !",d:"La marionnette li\xE9geoise au nez rouge. Mauvaise t\xEAte, grand c\u0153ur, et toujours raison."},moussis:{n:"Les Blancs Moussis",m:"Les Blancs Moussis !",d:"\xC0 la Laetare de Stavelot, ils taquinent tout le monde avec leur long nez rouge et des vessies de porc."},stilts:{n:"Les \xE9chasseurs de Namur",m:"Les \xE9chasseurs de Namur !",d:"Ils se battent perch\xE9s sur des \xE9chasses depuis le quinzi\xE8me si\xE8cle. Pour l\u2019\xC9chasse d\u2019or."},brabo:{n:"Brabo",m:"Brabo lance la main !",d:"Il a tranch\xE9 la main du g\xE9ant et l\u2019a jet\xE9e dans l\u2019Escaut. C\u2019est la l\xE9gende d\u2019Anvers."}},words:[["Drache","Une pluie battante, soudaine et tr\xE8s mouill\xE9e.","\xAB Prends ton parapluie, il va dracher. \xBB"],["Brol","Du d\xE9sordre, ou un truc sans nom.","\xAB C\u2019est quoi ce brol dans ton coffre ? \xBB"],["Dikkenek","Un gros cou : quelqu\u2019un qui se vante.","\xAB Il double \xE0 droite, le dikkenek. \xBB"],["Ket","Un gamin de Bruxelles, un vrai.","\xAB Salut ket, \xE7a va ? \xBB"],["Couque","Une viennoiserie, ou un gros biscuit.","\xAB Une couque au beurre pour la route ? \xBB"],["Dringuelle","Un pourboire, un peu d\u2019argent de poche.","\xAB Mamy m\u2019a donn\xE9 une dringuelle. \xBB"],["Septante","Soixante-dix, mais en logique.","\xAB J\u2019habite au septante-sept. \xBB"],["Tant\xF4t","Un peu plus tard, ou un peu plus t\xF4t.","\xAB On se voit tant\xF4t ! \xBB"],["Loque","Un torchon ou une serpilli\xE8re.","\xAB Passe un coup de loque sur le pare-brise. \xBB"],["Amai","Un \xAB oh l\xE0 l\xE0 \xBB venu de Flandre.","\xAB Amai, quel bouchon ! \xBB"],["Zinneke","Un chien b\xE2tard, ou un Bruxellois fier de ses m\xE9langes.","\xAB Moi ? Un pur zinneke. \xBB"],["En stoemelings","En cachette, sans faire de bruit.","\xAB Il a pris la BAU en stoemelings. \xBB"],["Fritkot","La baraque \xE0 frites. Un monument national.","\xAB Rendez-vous au fritkot. \xBB"],["GSM","Un t\xE9l\xE9phone portable.","\xAB L\xE2che ton GSM quand tu conduis. \xBB"],["Savoir","Pouvoir, \xEAtre capable de.","\xAB Je ne sais pas ouvrir le coffre. \xBB"],["Il fait cru","Il fait froid et humide.","\xAB Mets ta veste, il fait cru. \xBB"],["End\xE9ans","Dans le d\xE9lai de.","\xAB Travaux finis end\xE9ans les vingt ans. \xBB"],["Carabistouille","Une b\xEAtise, une histoire invent\xE9e.","\xAB Fin du chantier demain ? Carabistouille ! \xBB"],["Tirer son plan","Se d\xE9brouiller tout seul.","\xAB Le GPS est mort, tire ton plan. \xBB"],["Un \u0153uf \xE0 peler","Avoir un compte \xE0 r\xE9gler avec quelqu\u2019un.","\xAB J\u2019ai un \u0153uf \xE0 peler avec ce chantier. \xBB"]],msg:{"crash.hole":["Nid-de-poule ! Jante voil\xE9e","Potverdekke, un trou !","La poule n\u2019est pas contente"],"crash.works":["En plein dans les travaux !","Le chantier \xE9tait pourtant ferm\xE9\u2026"],"crash.acc":["Carambolage !","Un accident de plus"],"crash.car":["Accrochage ! Constat ?","Non, peut-\xEAtre !","A\xEFe, la carrosserie"],"crash.truck":["Embouti le camion !","Il ne t\u2019a pas vu, fieu"],"crash.panne":["La voiture en panne !","Sur la BAU, vraiment ?"],"crash.amb":["Tu as bloqu\xE9 l\u2019ambulance !"],"crash.pepe":["Tu as embouti le p\xE9p\xE9 !","Le p\xE9p\xE9 ne bouge pas"],"crash.tracteur":["Dans le tracteur !"],"crash.insere":["Queue de poisson ! Et il freine, en plus","La priorit\xE9 de droite, qu\u2019il disait","Ins\xE9r\xE9\u2026 dans ton capot"],"crash.speeder":["Le dikkenek t\u2019a percut\xE9 !"],"crash.caravan":["La caravane t\u2019a eu !"],"crash.convoi":["Contre le cornet g\xE9ant !"],"crash.boss":["\xC9cras\xE9 par le chantier !"],"crash.bcone":["Un c\xF4ne du chantier !"],"crash.baril":["Un baril de goudron !"],"crash.boar":["Le sanglier avait priorit\xE9 !"],"crash.chou":["Glissade sur un chou !"],"crash.velo":["Pardon, meneer !"],shield:["Le cornet t\u2019a prot\xE9g\xE9 !"],storm:["TEMP\xCATE DE FRITES !"],fly:["D\xE9collage !"],tunnel:["Tunnel : croise les doigts"],fog:["Brouillard ! On n\u2019y voit plus rien"],boar:["Sanglier !"],choux:["Des choux de Bruxelles !"],ice:["Verglas !"],bau:["Amende : la BAU n\u2019est pas une bande !"],"grease.hit":["Bien huil\xE9, le chauffard !","Dans le d\xE9cor, fieu !","Et une friture, une !"],"grease.amb":["Pas sur l\u2019ambulance !"],"flash.bau":["Flash\xE9 sur la BAU !"],"flash.cam":["Flash\xE9 \xE0 {n} km/h !"],"flash.ok":["Radar pass\xE9, tout sage"],"toll.hint":["Prends la barri\xE8re verte"],"toll.ok":["\xC7a passe !"],"toll.no":["Barri\xE8re ferm\xE9e !"],"amb.ok":["Merci pour l\u2019ambulance !"],"got.frite":["Cornet ! Bouclier pr\xEAt"],"got.frite3":["3 cornets : temp\xEAte pr\xEAte !"],"got.gaufre":["Gaufre ! Avec chantilly"],"got.roadstar":["Fus\xE9e en stock !"],"got.praline":["MODE ODIN !","P\xC8RE DE TOUTE CHOSE !"],"got.speculoos":["Speculoos ! Jusqu\u2019au prochain choc"],"got.pistolet":["Un pistolet ! +1 vie"],"got.mayo":["Mayo ! Tout colle, jusqu\u2019au choc"],"bonus.count":["{n} {item} !"],"cp.clean":["{city} sans une griffe !"],"cp.pass":["{city}, on continue"],"sprint.border":["Derni\xE8re ligne droite !"],"sprint.city":["{city} est en vue !"],insere:["Il s\u2019ins\xE8re sans regarder !","Priorit\xE9 de droite, qu\u2019il croit !","Le clignotant ? En option !"],pousse:["Pardon, chef !","Un petit coup d\u2019\xE9paule !","Tasse-toi, fieu !","Constat \xE0 l\u2019amiable ?"],"pousse.out":["Dans la berme !","Il \xE9tait gar\xE9 l\xE0 ?"],"pousse.fou":["Chauffard au tapis !","Retour \xE0 l\u2019envoyeur !"],"canette.ok":["Sant\xE9, et bouge de l\xE0 !","Il a compris le message","Livraison \xE0 domicile !"],"canette.non":["Cling ! M\xEAme pas mal","Rat\xE9, \xE7a rebondit"],"canette.pv":["Et la police a tout vu !","D\xE9p\xF4t sauvage : amende !"],"insere.ok":["Queue de poisson esquiv\xE9e !","Bien vu, fieu !"],"insere.sage":["Il a c\xE9d\xE9 le passage. Un miracle !"],"speeder.right":["Doubl\xE9 par la droite !"],"speeder.left":["Et sans clignotant !"],"boss.dead":["CHANTIER TERMIN\xC9 ! +{n}"],"boss.half":["Il colle de partout !","Encore cinq babeluttes !"],ravito:["Derni\xE8re friterie avant travaux !"],canon:["CANON \xC0 BABELUTTES !"],"fin.sante":["Sant\xE9, fieu !","Moteur coup\xE9. Sant\xE9 !"],"boss.storm":["Pleine frite !"],"boss.back":["Il fait marche arri\xE8re !"],"boss.star":["Praline contre pelleteuse !"],"say.hog":["Chauffard derri\xE8re ! La graisse !"],"say.near5":["Ric-rac ! Tu tires ton plan"],"say.mult5":["\xD75 ! Oufti !"],"say.clean":["Pas une griffe : bravo fieu"],"say.noholes":["Aucun nid-de-poule. En Belgique !"],"say.holes3":["La collection de poules avance"],"say.flash2":["Deux photos ! Tu veux l\u2019album ?"],"say.amb3":["Trois ambulances : bien \xE9lev\xE9"],"say.amb5":["Cinq ! L\u2019h\xF4pital te remercie"]},bossName:"Le Chantier \xC9ternel",bossHint:"Mets-toi derri\xE8re lui : le canon tire tout seul",news:{1:"Aux entr\xE9es d\u2019autoroute, gare aux queues de poisson. Et le p\xE9p\xE9 roule \xE0 60.",2:"Des chauffards te collent au train ? L\xE2che la graisse de friture.",3:"Caravanes et camions de choux. Speculoos et mayo durent jusqu\u2019au choc.",4:"Brouillard, verglas et sangliers. Courage.",5:"Convois exceptionnels. Et au bout, un tr\xE8s gros chantier. Pr\xE9vois des babeluttes."},radioName:"Info trafic",radio:{all:["Ring de Bruxelles : bouchon signal\xE9 depuis 1997.","Un nid-de-poule a \xE9t\xE9 rebouch\xE9 ce matin. Les autorit\xE9s enqu\xEAtent.","Travaux sur toute la ligne. Fin pr\xE9vue en 2041, peut-\xEAtre.","Un automobiliste a trouv\xE9 une route sans travaux. Il est attendu en clinique.","Une poule sauvage aper\xE7ue dans un nid-de-poule. Prudence.","M\xE9t\xE9o : averses, puis drache, puis averses.","On recherche des panneaux \xAB fin de chantier \xBB. Aucun t\xE9moin.","Un camion de gaufres est en panne. Merci de ne pas vous arr\xEAter. Trop tard.","La bande d\u2019arr\xEAt d\u2019urgence n\u2019est pas une bande de d\xE9passement. M\xEAme pour toi.","P\xE9nurie de sauce andalouse sur les aires d\u2019autoroute. La cellule de crise est r\xE9unie.","Un dikkenek en voiture noire double tout le monde. Il est en retard pour rien.","Six ministres de la Mobilit\xE9 se sont r\xE9unis. Ils ont fix\xE9 la date de la prochaine r\xE9union."],bxl:["Tunnel de Bruxelles : la plaque du plafond tient encore. Bonne nouvelle.","Le Ring est fluide ! Pardon, erreur de lecture."],mons:["Le Doudou est sorti. Le dragon a \xE9t\xE9 vu pr\xE8s de l\u2019autoroute.","Binche : les Gilles r\xE9clament une bande r\xE9serv\xE9e."],val:["Dernier fritkot avant la France. Faites le plein de mayonnaise.","Les douaniers s\u2019ennuient. Souriez-leur."],liege:["Drache nationale sur l\u2019E40. Essuie-glaces au maximum.","Un Li\xE9geois a vu le soleil. Il est en \xE9tat de choc, oufti."],ard:["Un sanglier fait du stop vers Arlon.","Brouillard dense. Les sapins ont disparu, les sangliers non."],anv:["Port d\u2019Anvers : un conteneur de frites est tomb\xE9 sur l\u2019E19.","Les caravanes rentrent de vacances. Courage."]},vms:{all:[["TRAVAUX","JUSQU\u2019EN 2041"],["RING","BOUCHON DEPUIS 1997"],["NIDS-DE-POULE","SUR 12 KM"],["PLUIE","DEMAIN AUSSI"],["FRITERIE","\xC0 500 M"],["ATTENTION","POULES SUR LA ROUTE"],["ROUTE EN BON \xC9TAT","(MAIS NON)"],["PAS DE PANIQUE","C\u2019EST NORMAL"],["RALENTISSEZ","OU PAS"],["GARDEZ","VOS JANTES"],["CHAUFFARDS","DANS LE R\xC9TRO"],["D\xC9VIATION","DE LA D\xC9VIATION"]],bxl:[["TUNNEL","CROISEZ LES DOIGTS"]],mons:[["DOUDOU","DIMANCHE"]],val:[["FRANCE","BIENT\xD4T"]],liege:[["DRACHE","NATIONALE"]],ard:[["SANGLIERS","SUR 20 KM"]],anv:[["CHANTIER \xC9TERNEL","DROIT DEVANT"]],fr:[["P\xC9AGE","\xC0 DROITE, \xC0 GAUCHE\u2026"]],de:[["ENDE","DU TEMPOLIMIT"]],lux:[["ESSENCE","MOINS CH\xC8RE"]],nl:[["PAS OP","FIETSERS"]]},end:{none:["\xC9tape boucl\xE9e. Les travaux, eux, sont toujours l\xE0.","Arriv\xE9 ! Le fritkot \xE9tait encore ouvert.","Bien jou\xE9. Le GPS applaudit."],fr:["Bienvenue en France ! Les nids-de-poule sont rest\xE9s \xE0 la douane.","Ici, l\u2019autoroute est payante. Mais lisse."],de:["Willkommen ! La route est si lisse qu\u2019on s\u2019ennuierait presque.","En Allemagne, pas de limite. Profites-en."],lux:["Bienvenue au Luxembourg. Fais le plein, tu reviendras.","Ici, m\xEAme les jerrycans sont rentables."],nl:["Welkom ! Ici, les v\xE9los ont toujours raison.","La route est plate. La caravane aussi."]},guy:["Pfff\u2026 le Ring.","Les travaux ? Depuis 1997.","Tu veux une frite ?","\xC7a roule ? Non.","Sant\xE9 !","Il va dracher, je te dis.","Moi, je bouge plus d\u2019ici.","T\u2019as vu ce dikkenek ?"],over:["La d\xE9panneuse arrive. Dans deux heures.","Le garagiste a dit \xAB amai \xBB et il a souri.","Constat \xE0 l\u2019amiable, en trois langues.","La Titine en a vu d\u2019autres. Mais pas beaucoup."]};var V1={code:"nl",label:"Nederlands",ui:{canStock:"{n} blikjes",canPrice:"13 cent per stuk",canEmpty:"Geen blikjes meer! Te koop in de garage, bij de gocart",canFull:"De koffer zit vol",canNew:"Blikjes vrijgespeeld: zes om te beginnen",tagline:"Overleef de Belgische snelwegen",play:"Spelen",cont:"Verder rijden",map:"Etappes",garage:"Garage",album:"Album",settings:"Instellingen",back:"Terug",close:"Sluiten",ok:"Begrepen",pause:"Pauze op de parking",resume:"Verder rijden",restart:"Opnieuw beginnen",quit:"Terug naar de etappes",next:"Volgende etappe",again:"Nog eens",toMap:"Naar de etappes",bonusGo:"Naar de bonus",home:"Start",score:"Score",best:"Record",cub:"Cuberdons",stars:"Sterren",distance:"Afstand",newBest:"Nieuw record!",earned:"Verdiend",total:"Totaal",near:"Nippertjes",crash:"Botsingen",over:"In panne!",overSub:"De takelwagen komt eraan. Binnen twee uur.",contFree:"Herstellen en verder rijden",contOnce:"E\xE9n keer per etappe",giveUp:"Met de trein naar huis",done:"Etappe voorbij!",border:"Grens over!",bonusDone:"Bonus voorbij!",final:"Je bent door heel Belgi\xEB gereden!",finalSub:"En de auto rijdt nog. Ronde 2 is open: zelfde wegen, minder genade.",locked:"Gesloten",needStage:"Rij eerst de vorige etappe uit",needEndless:"Rij etappe 3 uit om dit te openen",endless:"Eindeloze Ring",endlessSub:"Rij tot je stilvalt. Een tunnel brengt je van streek naar streek.",tour1:"Ronde 1",tour2:"Ronde 2",tour2Lock:"Rij eerst de zes etappes van ronde 1 uit",stage:"Etappe",region:"Streek",buy:"Kopen",use:"Rijden",used:"Aan het stuur",color:"Kleur",missing:"Je hebt nog {n} cuberdons nodig",notEnough:"Niet genoeg cuberdons",albumFolk:"Folklore",albumWords:"Woordenboek",folkHint:"Te zien op een brug",wordHint:"Nog te ontdekken",newWord:"Nieuw woord",newFolk:"In het album",newCar:"In de garage!",language:"Taal",music:"Muziek",sounds:"Geluiden",vibration:"Trillen",quality:"Beeld",qAuto:"Auto",qLow:"Licht",qMedium:"Gemiddeld",qHigh:"Mooi",calm:"Zachte effecten",calmSub:"Minder schokken en geen flitsen",buttons:"Knoppen op het scherm",buttonsSub:"Naast het vegen",tutorial:"Uitleg opnieuw tonen",reset:"Mijn voortgang wissen",resetAsk:"Alles wissen? Sterren, garage en album beginnen opnieuw.",yes:"Ja, wissen",no:"Nee",on:"Ja",off:"Nee",about:"Over dit spel",privacy:"Privacy",editor:"Uitgever en contact",country:"Belgi\xEB",creditsT:"Met dank aan",privacyLink:"Volledig privacybeleid lezen",version:"Versie",aboutText:"Belgian Roads is een humoristisch en onafhankelijk spel. Het heeft geen band met een overheid, een merk of een stad. De wegenwerken zijn helaas wel echt.",credits:"Idee, muziek en leiding: {who}. Programmering en 3D-modellen: Claude (Anthropic). Lettertype Overpass, SIL OFL-licentie. Engine three.js, MIT-licentie. Klankbank FluidR3, MIT-licentie.",privacyText:"Het spel verzamelt geen gegevens. Geen account, geen reclame, geen tracking. Je voortgang blijft op dit toestel.",howto:"Hoe speel je?",objects:"Oprapen",dangers:"Ontwijken",beer:"Achter het stuur is het nul alcohol. Hij rijdt niet.",storm:"Frietstorm",rocket:"Raket",swipe:"Veeg over het scherm",loading:"De auto komt uit de garage\u2026",webgl:"Je toestel kan de 3D van dit spel niet tonen.",kmh:"km/u",gears:["Rustig","Gewoon","Plankgas"],mirror:"Spiegel",stars3:"Drie sterren!",bonusEarn:"{n} {item} opgeraapt",leg:"Streek {n}",shake:"",resumeIn:"Klaar?"},tut:{right:"Veeg naar rechts om van rijstrook te wisselen",left:"En naar links",up:"Veeg omhoog om gas te geven",down:"En omlaag om te vertragen",cub:"Raap cuberdons op: dat is je geld",done:"Dat was het! Goeie reis, en veel moed."},levels:{bxl:{name:"De Brusselse Ring",from:"Brussel",to:"Ring West",mid:["Zaventem","Ukkel"],sub:"Dageraad boven de hoofdstad"},mons:{name:"Volle zon in Henegouwen",from:"Ring",to:"Bergen",mid:["Halle","Zinnik"],sub:"Werken en reuzen"},val:{name:"Op naar Frankrijk",from:"Bergen",to:"Valenciennes",mid:["Saint-Ghislain","Qui\xE9vrain"],sub:"Gouden uur, grens in zicht"},liege:{name:"Stortregen in Luik",from:"Luik",to:"Aken",mid:["Herstal","Welkenraedt"],sub:"Ruitenwissers op volle kracht"},ard:{name:"Nacht in de Ardennen",from:"Namen",to:"Aarlen",mid:["Marche-en-Famenne","Neufch\xE2teau"],sub:"Everzwijnen, ijzel en mist"},anv:{name:"De Eeuwige Werf",from:"Antwerpen",to:"Breda",mid:["Brecht","Meer"],sub:"Hij wacht je op vlak voor de grens"},ring:{name:"Eindeloze Ring",to:"nergens"}},bonus:{fr:{name:"Tol in Frankrijk",sub:"Neem de groene slagboom, raap croissants op",item:"croissants"},de:{name:"Autobahn zonder limiet",sub:"300 km/u en zoveel mogelijk bretzels",item:"bretzels"},lux:{name:"Voltanken in Luxemburg",sub:"Raap de jerrycans op voor de pomp",item:"jerrycans"},nl:{name:"Hollands fietspad",sub:"Ontwijk de fietsers, raap stroopwafels op",item:"stroopwafels"}},obj:{finish:"De finish halen",cub:"{n} cuberdons oprapen",crash:["Geen enkele botsing","Hoogstens 1 botsing","Hoogstens 2 botsingen"],amb:"{n} ziekenwagens doorlaten",holes:"Alle putten ontwijken",near:"{n} keer op het nippertje",flash:"Niet geflitst worden",fast:"{n} m plankgas rijden",mult:"Vermenigvuldiger \xD7{n} halen"},veh:{titine:{n:"De Titine",d:"Drie lagen verf, nul airbags, een groot hart.",p:"Betrouwbaar. Nu ja, bijna."},camion:{n:"De rijdende frituur",d:"Je ruikt ze van twee kilometer ver.",p:"Start met een puntzak en vindt er meer"},break:{n:"De vakantiebreak",d:"De zee, de hond en te veel valiezen.",p:"E\xE9n leven extra"},cuistax:{n:"De gocart",d:"Geleend op de dijk. Maandag brengen we hem terug.",p:"Trekt cuberdons aan en speelt blikjes vrij"},tracteur:{n:"De tractor van nonkel",d:"Rijdt overal, vooral waar het niet mag.",p:"Voelt geen putten"},roadstar:{n:"De Roadstar",d:"Een cabrio met raketten. Waarom niet.",p:"Start met een raket, vliegt langer"}},items:{cub:["Cuberdon","Het geld van het spel"],frite:["Puntzak friet","Een schild. Met drie: storm!"],roadstar:["Raket","Vliegt over het verkeer"],gaufre:["Wafel","Punten, met slagroom"],praline:["Praline","ODIN-modus: vijf seconden onkwetsbaar"],speculoos:["Speculoos","Vertraagt de tijd tot de volgende botsing"],pistolet:["Belegd broodje","Geeft een leven terug"],mayo:["Mayonaise","Trekt alles aan tot de volgende botsing"],canette:["Blikje","Te koop in de garage bij de gocart. E\xE9n verjaagt een auto, drie een vrachtwagen"],graisse:["Frituurvet","Los het als een wegpiraat achter je zit: hij vliegt eraf"]},dangers:{hole:["Put in de weg","Let op voor de kip"],amb:["Ziekenwagen","Verlaat de strook met blauw licht"],cam:["Flitspaal","Van het gas voor je voorbijrijdt"],bau:["Pechstrook","Drie seconden, niet langer"],speeder:["Wegpiraat","Zijn koplampen tonen waar hij langskomt"],insere:["Oprit","De oranje strook toont waar hij invoegt"],works:["Wegenwerken","Sinds 1997"]},folk:{manneken:{n:"Manneken Pis",m:"Manneken Pis op de brug!",d:"De kleinste en bekendste Brusselaar. Hij heeft meer dan duizend kostuums en draagt er meestal geen."},gilles:{n:"De Gilles van Binche",m:"De Gilles van Binche!",d:"Met carnaval gooien ze sinaasappels naar het volk. Teruggooien brengt ongeluk, en het is onbeleefd."},giants:{n:"De reuzen van Aat",m:"De reuzen van Aat!",d:"Goliath trouwt elk jaar in augustus. Dezelfde dag vecht hij tegen David. Een drukke agenda."},dragon:{n:"De Doudou van Bergen",m:"De Doudou is los!",d:"Sint-Joris vecht tegen de draak op de Grote Markt. Een haar uit de staart brengt een jaar geluk."},tchantches:{n:"Tchantch\xE8s",m:"Tchantch\xE8s groet je!",d:"De Luikse marionet met de rode neus. Koppig, een groot hart, en altijd gelijk."},moussis:{n:"De Blancs Moussis",m:"De Blancs Moussis!",d:"Op Laetare plagen ze iedereen in Stavelot met hun lange rode neus en varkensblazen."},stilts:{n:"De steltenlopers van Namen",m:"De steltenlopers van Namen!",d:"Ze vechten al op stelten sinds de vijftiende eeuw. Voor de Gouden Stelt."},brabo:{n:"Brabo",m:"Brabo gooit de hand!",d:"Hij hakte de hand van de reus af en gooide ze in de Schelde. Zo gaat de legende van Antwerpen."}},words:[["Drachen","Heel hard regenen.","\u201CPak uw paraplu, het gaat drachen.\u201D"],["Brol","Rommel, of iets zonder naam.","\u201CWat is dat voor brol in uw koffer?\u201D"],["Dikkenek","Iemand die graag opschept.","\u201CRechts inhalen, wat een dikkenek.\u201D"],["Ket","Een echte Brusselse jongen.","\u201CDag ket, alles goed?\u201D"],["Goesting","Zin in iets. Onvertaalbaar.","\u201CGoesting in een friet?\u201D"],["Drinkgeld","Een fooi, wat zakgeld.","\u201CVan bomma kreeg ik drinkgeld.\u201D"],["Seffens","Zo meteen. Of straks.","\u201CIk kom seffens!\u201D"],["Plezant","Leuk.","\u201CDat was een plezante rit.\u201D"],["Ambetant","Vervelend.","\u201CDie werken zijn ambetant.\u201D"],["Amai","Een oh-la-la voor elke situatie.","\u201CAmai, wat een file!\u201D"],["Zinneke","Een bastaardhond, of een trotse Brusselaar van alle kanten.","\u201CIk? Een echte zinneke.\u201D"],["In stoemelings","Stiekem.","\u201CHij nam in stoemelings de pechstrook.\u201D"],["Frietkot","De frituur. Nationaal erfgoed.","\u201CAfspraak aan \u2019t frietkot.\u201D"],["GSM","Een mobiele telefoon.","\u201CLeg uw gsm weg als ge rijdt.\u201D"],["Allez","Komaan. Of: vooruit. Of: echt?","\u201CAllez, rijden!\u201D"],["Nonkel","Een oom.","\u201CDe tractor is van nonkel Jos.\u201D"],["Content","Tevreden.","\u201CGeen enkele put, ik ben content.\u201D"],["Zever","Onzin.","\u201CWerken klaar tegen morgen? Zever!\u201D"],["Uw plan trekken","Het zelf oplossen.","\u201CDe gps is kapot, trek uw plan.\u201D"],["Een eitje te pellen","Nog iets uit te praten hebben.","\u201CIk heb een eitje te pellen met die werf.\u201D"]],msg:{"crash.hole":["Een put! Velg kapot","Miljaar, een gat!","De kip is niet content"],"crash.works":["Midden in de werken!","Die werf was nochtans dicht\u2026"],"crash.acc":["Kettingbotsing!","Nog een ongeval"],"crash.car":["Blikschade! Papieren?","Amai, mijn koets!","Dat gaat geld kosten"],"crash.truck":["Achterop de camion!","Hij heeft u niet gezien"],"crash.panne":["De auto in panne!","Op de pechstrook, echt?"],"crash.amb":["Je blokkeerde de ziekenwagen!"],"crash.pepe":["Tegen de bompa!","De bompa wijkt niet"],"crash.tracteur":["Tegen de tractor!"],"crash.insere":["Afgesneden! En hij remt nog ook","Voorrang van rechts, zei hij","Ingevoegd\u2026 in je motorkap"],"crash.speeder":["Geramd door de dikkenek!"],"crash.caravan":["De caravan had je te pakken!"],"crash.convoi":["Tegen de reuzenfriet!"],"crash.boss":["Geplet door de werf!"],"crash.bcone":["Een kegel van de werf!"],"crash.baril":["Een vat teer!"],"crash.boar":["Het everzwijn had voorrang!"],"crash.chou":["Uitgegleden over een spruit!"],"crash.velo":["Pardon, meneer!"],shield:["De puntzak heeft je gered!"],storm:["FRIETSTORM!"],fly:["Opstijgen!"],tunnel:["Tunnel: duimen maar"],fog:["Mist! Niets meer te zien"],boar:["Everzwijn!"],choux:["Brusselse spruiten!"],ice:["IJzel!"],bau:["Boete: dat is geen rijstrook!"],"grease.hit":["Goed gesmeerd, die piraat!","De berm in, manneke!","E\xE9n keer frituren!"],"grease.amb":["Niet op de ziekenwagen!"],"flash.bau":["Geflitst op de pechstrook!"],"flash.cam":["Geflitst aan {n} km/u!"],"flash.ok":["Flitspaal voorbij, braaf"],"toll.hint":["Neem de groene slagboom"],"toll.ok":["Erdoor!"],"toll.no":["Slagboom dicht!"],"amb.ok":["Bedankt van de ziekenwagen!"],"got.frite":["Puntzak! Schild klaar"],"got.frite3":["3 puntzakken: storm klaar!"],"got.gaufre":["Een wafel! Met slagroom"],"got.roadstar":["Raket aan boord!"],"got.praline":["ODIN-MODUS!","ALVADER!"],"got.speculoos":["Speculoos! Tot de volgende botsing"],"got.pistolet":["Een broodje! +1 leven"],"got.mayo":["Mayo! Alles plakt, tot je botst"],"bonus.count":["{n} {item}!"],"cp.clean":["{city} zonder een kras!"],"cp.pass":["{city}, we rijden door"],"sprint.border":["Laatste rechte lijn!"],"sprint.city":["{city} is in zicht!"],insere:["Hij voegt in zonder te kijken!","Voorrang van rechts, denkt hij!","Een pinker? Dat is een optie!"],pousse:["Sorry, chef!","Een duwtje opzij!","Schuif eens op, maat!"],"pousse.out":["De berm in!"],"pousse.fou":["Wegpiraat uitgeschakeld!","Koekje van eigen deeg!"],"canette.ok":["Sant\xE9, en uit de weg!","Hij heeft het begrepen","Thuislevering!"],"canette.non":["Kling! Voelt er niks van"],"canette.pv":["En de politie zag alles!","Sluikstorten: boete!"],"insere.ok":["Mooi ontweken!","Goed gezien, maat!"],"insere.sage":["Hij liet je voor. Een mirakel!"],"speeder.right":["Rechts ingehaald!"],"speeder.left":["En zonder pinker!"],"boss.dead":["WERKEN GEDAAN! +{n}"],"boss.half":["Hij plakt overal!","Nog vijf babelutten!"],ravito:["Laatste frituur voor de werken!"],canon:["BABELUTTENKANON!"],"fin.sante":["Sant\xE9, maat!","Motor uit. Sant\xE9!"],"boss.storm":["Volle lading friet!"],"boss.back":["Hij rijdt achteruit!"],"boss.star":["Praline tegen graafmachine!"],"say.hog":["Wegpiraat achter je! Het vet!"],"say.near5":["Op het nippertje! Goed gedaan"],"say.mult5":["\xD75! Amai!"],"say.clean":["Geen kras: proper gereden"],"say.noholes":["Geen enkele put. In Belgi\xEB!"],"say.holes3":["Je kippenren groeit"],"say.flash2":["Twee foto\u2019s! Wil je het album?"],"say.amb3":["Drie ziekenwagens: goed opgevoed"],"say.amb5":["Vijf! Het ziekenhuis bedankt je"]},bossName:"De Eeuwige Werf",bossHint:"Ga achter hem rijden: het kanon schiet vanzelf",news:{1:"Let op bij de opritten: ze snijden je de pas af. En de bompa rijdt 60.",2:"Zit er een wegpiraat op je bumper? Los het frituurvet.",3:"Caravans en camions vol spruiten. Speculoos en mayo werken tot je botst.",4:"Mist, ijzel en everzwijnen. Veel moed.",5:"Uitzonderlijk vervoer. En op het einde iets heel groots."},radioName:"Verkeersinfo",radio:{all:["Brusselse Ring: file gemeld sinds 1997.","Vanmorgen werd een put gevuld. De politie onderzoekt de zaak.","Werken over de hele lijn. Klaar in 2041, misschien.","Een bestuurder vond een weg zonder werken. Hij wordt verwacht in de kliniek.","Een wilde kip werd gezien in een put. Opgelet.","Weer: buien, dan stortregen, dan buien.","Gezocht: borden \u201Ceinde werken\u201D. Geen getuigen.","Een camion met wafels staat in panne. Gelieve niet te stoppen. Te laat.","De pechstrook is geen inhaalstrook. Ook niet voor jou.","Tekort aan andalousesaus op de parkings. De crisiscel vergadert.","Een dikkenek in een zwarte auto haalt iedereen in. Hij is te laat voor niets.","Zes ministers van Mobiliteit vergaderden. Ze prikten een datum voor de volgende vergadering."],bxl:["Brusselse tunnel: de plafondplaat hangt er nog. Goed nieuws.","De Ring is filevrij! Excuseer, verkeerd blad."],mons:["De Doudou is los. De draak werd gezien aan de snelweg.","Binche: de Gilles eisen een eigen rijstrook."],val:["Laatste frietkot voor Frankrijk. Sla mayonaise in.","De douaniers vervelen zich. Lach eens."],liege:["Stortregen op de E40. Ruitenwissers op maximum.","Een Luikenaar zag de zon. Hij is in shock."],ard:["Een everzwijn lift richting Aarlen.","Dichte mist. De dennen zijn weg, de everzwijnen niet."],anv:["Haven van Antwerpen: container met friet op de E19 gevallen.","De caravans komen terug van vakantie. Veel moed."]},vms:{all:[["WERKEN","TOT 2041"],["RING","FILE SINDS 1997"],["PUTTEN","OVER 12 KM"],["REGEN","MORGEN OOK"],["FRITUUR","OVER 500 M"],["OPGELET","KIPPEN OP DE WEG"],["WEG IN GOEDE STAAT","(GRAPJE)"],["GEEN PANIEK","DIT IS NORMAAL"],["VERTRAAG","OF NIET"],["HOU UW","VELGEN BIJ"],["WEGPIRATEN","IN DE SPIEGEL"],["OMLEIDING","VAN DE OMLEIDING"]],bxl:[["TUNNEL","DUIMEN MAAR"]],mons:[["DOUDOU","ZONDAG"]],val:[["FRANKRIJK","BIJNA"]],liege:[["STORTREGEN","VAN HET HUIS"]],ard:[["EVERZWIJNEN","OVER 20 KM"]],anv:[["EEUWIGE WERF","RECHTDOOR"]],fr:[["TOL","LINKS, RECHTS\u2026"]],de:[["ENDE","TEMPOLIMIT"]],lux:[["BENZINE","GOEDKOPER"]],nl:[["PAS OP","FIETSERS"]]},end:{none:["Etappe voorbij. De werken staan er nog.","Aangekomen! Het frietkot was nog open.","Goed gereden. De gps applaudisseert."],fr:["Welkom in Frankrijk! De putten bleven aan de grens.","Hier betaal je tol. Maar het ligt er glad bij."],de:["Willkommen! De weg is zo glad dat het bijna saai wordt.","In Duitsland is er geen limiet. Profiteer ervan."],lux:["Welkom in Luxemburg. Tank vol, je komt terug.","Hier brengt zelfs een jerrycan op."],nl:["Welkom! Hier hebben fietsers altijd gelijk.","De weg is plat. De caravan ook."]},guy:["Pfff\u2026 de Ring.","De werken? Sinds 1997.","Wil je een frietje?","Rijdt het door? Nee.","Sant\xE9!","Het gaat regenen, ik zeg het u.","Ik blijf hier zitten.","Zag je die dikkenek?"],over:["De takelwagen komt eraan. Binnen twee uur.","De garagist zei \u201Camai\u201D en glimlachte.","Een aanrijdingsformulier, in drie talen.","De Titine heeft al erger gezien. Maar niet veel."]};var W1={code:"en",label:"English",ui:{canStock:"{n} cans",canPrice:"13 cents each",canEmpty:"Out of cans! Buy more in the garage, by the cuistax",canFull:"The boot is full",canNew:"Cans unlocked: six to get you started",tagline:"Survive the Belgian motorways",play:"Play",cont:"Continue",map:"Stages",garage:"Garage",album:"Album",settings:"Settings",back:"Back",close:"Close",ok:"Got it",pause:"Rest area",resume:"Back on the road",restart:"Start again",quit:"Back to the stages",next:"Next stage",again:"Play again",toMap:"See the stages",bonusGo:"To the bonus",home:"Home",score:"Score",best:"Best",cub:"Cuberdons",stars:"Stars",distance:"Distance",newBest:"New best!",earned:"Earned",total:"Total",near:"Close calls",crash:"Crashes",over:"Broken down!",overSub:"The tow truck is coming. In two hours.",contFree:"Repair and continue",contOnce:"Once per stage",giveUp:"Take the train home",done:"Stage complete!",border:"Border crossed!",bonusDone:"Bonus complete!",final:"You crossed all of Belgium!",finalSub:"And the car still runs. Tour 2 is open: same roads, less mercy.",locked:"Locked",needStage:"Finish the previous stage",needEndless:"Finish stage 3 to unlock",endless:"Endless Ring",endlessSub:"Drive until you break down. A tunnel leads from one region to the next.",tour1:"Tour 1",tour2:"Tour 2",tour2Lock:"Finish the six stages of Tour 1",stage:"Stage",region:"Region",buy:"Buy",use:"Drive",used:"In use",color:"Colour",missing:"You need {n} more cuberdons",notEnough:"Not enough cuberdons",albumFolk:"Folklore",albumWords:"Belgian phrasebook",folkHint:"Spot it on a bridge",wordHint:"Word to discover",newWord:"New word",newFolk:"Added to the album",newCar:"In the garage!",language:"Language",music:"Music",sounds:"Sounds",vibration:"Vibration",quality:"Graphics",qAuto:"Auto",qLow:"Light",qMedium:"Medium",qHigh:"Best",calm:"Gentle effects",calmSub:"Less shaking and no flashes",buttons:"On-screen buttons",buttonsSub:"On top of swiping",tutorial:"Replay the tutorial",reset:"Erase my progress",resetAsk:"Erase everything? Stars, garage and album start from zero.",yes:"Yes, erase",no:"No",on:"On",off:"Off",about:"About",privacy:"Privacy",editor:"Publisher and contact",country:"Belgium",creditsT:"Credits",privacyLink:"Read the full policy",version:"Version",aboutText:"Belgian Roads is a humorous, independent game. It has no link with any authority, brand or city. The roadworks, sadly, are real.",credits:"Idea, music and direction: {who}. Programming and 3D models: Claude (Anthropic). Overpass typeface, SIL OFL licence. three.js engine, MIT licence. FluidR3 sound bank, MIT licence.",privacyText:"The game collects no data. No account, no ads, no tracking. Your progress stays on this device.",howto:"How to play",objects:"Pick up",dangers:"Avoid",beer:"Zero alcohol behind the wheel. He is not driving.",storm:"Fries storm",rocket:"Rocket",swipe:"Swipe the screen",loading:"Getting the car out of the garage\u2026",webgl:"Your device cannot display the game\u2019s 3D graphics.",kmh:"km/h",gears:["Easy","Normal","Flat out"],mirror:"Mirror",stars3:"Three stars!",bonusEarn:"{n} {item} collected",leg:"Region {n}",shake:"",resumeIn:"Ready?"},tut:{right:"Swipe right to change lane",left:"And left",up:"Swipe up to speed up",down:"And down to slow down",cub:"Pick up cuberdons: they are your money",done:"That\u2019s all! Safe travels, and good luck."},levels:{bxl:{name:"The Brussels Ring",from:"Brussels",to:"Ring West",mid:["Zaventem","Uccle"],sub:"Dawn over the capital"},mons:{name:"Sunny Hainaut",from:"Ring",to:"Mons",mid:["Halle","Soignies"],sub:"Roadworks and giants"},val:{name:"Off to France",from:"Mons",to:"Valenciennes",mid:["Saint-Ghislain","Qui\xE9vrain"],sub:"Golden hour, border ahead"},liege:{name:"Downpour in Li\xE8ge",from:"Li\xE8ge",to:"Aachen",mid:["Herstal","Welkenraedt"],sub:"Wipers on full speed"},ard:{name:"Ardennes by night",from:"Namur",to:"Arlon",mid:["Marche-en-Famenne","Neufch\xE2teau"],sub:"Wild boar, ice and fog"},anv:{name:"The Eternal Roadworks",from:"Antwerp",to:"Breda",mid:["Brecht","Meer"],sub:"It is waiting before the border"},ring:{name:"Endless Ring",to:"nowhere"}},bonus:{fr:{name:"French tolls",sub:"Take the green gate, grab the croissants",item:"croissants"},de:{name:"No-limit Autobahn",sub:"300 km/h and as many pretzels as you can",item:"pretzels"},lux:{name:"Cheap fuel in Luxembourg",sub:"Grab the jerrycans before the pump",item:"jerrycans"},nl:{name:"Dutch cycle path",sub:"Dodge the bikes, grab the stroopwafels",item:"stroopwafels"}},obj:{finish:"Reach the end",cub:"Collect {n} cuberdons",crash:["No crashes","1 crash at most","2 crashes at most"],amb:"Let {n} ambulances through",holes:"Avoid every pothole",near:"Pull off {n} close calls",flash:"Never get caught by a speed camera",fast:"Drive {n} m flat out",mult:"Reach the \xD7{n} multiplier"},veh:{titine:{n:"Titine",d:"Three coats of paint, no airbags, a huge heart.",p:"Reliable. Well, almost."},camion:{n:"The fries van",d:"You can smell it two kilometres away.",p:"Starts with a cone and finds more"},break:{n:"The holiday estate",d:"The seaside, the dog, and too many bags.",p:"One extra life"},cuistax:{n:"The cuistax",d:"A pedal cart borrowed from the seafront. Back on Monday.",p:"Attracts cuberdons and unlocks cans"},tracteur:{n:"Uncle\u2019s tractor",d:"Goes everywhere, mostly where it shouldn\u2019t.",p:"Immune to potholes"},roadstar:{n:"The Roadstar",d:"A convertible with rockets. Why not.",p:"Starts with a rocket, flies longer"}},items:{cub:["Cuberdon","A raspberry sweet, and your money"],frite:["Cone of fries","A shield. With three: storm!"],roadstar:["Rocket","Flies over the traffic"],gaufre:["Waffle","Points, with whipped cream"],praline:["Praline","ODIN mode: invincible for five seconds"],speculoos:["Speculoos","Slows down time until your next crash"],pistolet:["Filled roll","Gives back a life"],mayo:["Mayonnaise","Attracts everything until your next crash"],canette:["Can","Buy them in the garage with the cuistax. One scares off a car, three a lorry"],graisse:["Frying fat","Drop it when a road hog is on your tail: off he goes"]},dangers:{hole:["Pothole","Mind the hen"],amb:["Ambulance","Leave the lane lit in blue"],cam:["Speed camera","Slow down before you pass it"],bau:["Hard shoulder","Three seconds, no more"],speeder:["Road hog","His headlights show the lane he will take"],insere:["Slip road","The orange lane shows where he will cut in"],works:["Roadworks","Since 1997"]},folk:{manneken:{n:"Manneken Pis",m:"Manneken Pis on the bridge!",d:"The smallest and most famous citizen of Brussels. He owns over a thousand costumes and mostly wears none."},gilles:{n:"The Gilles of Binche",m:"The Gilles of Binche!",d:"At carnival they throw oranges to the crowd. Throwing them back brings bad luck, and it\u2019s rude."},giants:{n:"The giants of Ath",m:"The giants of Ath!",d:"Goliath gets married every August. He fights David on the same day. A busy schedule."},dragon:{n:"The Doudou of Mons",m:"The Doudou is out!",d:"Saint George fights the dragon on the main square. A hair from its tail brings a year of luck."},tchantches:{n:"Tchantch\xE8s",m:"Tchantch\xE8s says hello!",d:"The red-nosed puppet of Li\xE8ge. Stubborn, big-hearted, and always right."},moussis:{n:"The Blancs Moussis",m:"The Blancs Moussis!",d:"At the Stavelot carnival they tease everyone with their long red noses and pig bladders."},stilts:{n:"The stilt walkers of Namur",m:"The stilt walkers of Namur!",d:"They have fought each other on stilts since the fifteenth century. For the Golden Stilt."},brabo:{n:"Brabo",m:"Brabo throws the hand!",d:"He cut off the giant\u2019s hand and threw it in the Scheldt. So goes the legend of Antwerp."}},words:[["Drache","A sudden, very wet downpour.","\u201CTake your umbrella, it\u2019s going to drache.\u201D"],["Brol","A mess, or a thing with no name.","\u201CWhat\u2019s all this brol in your boot?\u201D"],["Dikkenek","Literally \u201Cfat neck\u201D: a show-off.","\u201COvertaking on the right? What a dikkenek.\u201D"],["Ket","A true Brussels kid.","\u201CHey ket, how\u2019s it going?\u201D"],["Couque","A pastry, or a very large biscuit.","\u201CA couque for the road?\u201D"],["Dringuelle","A tip, or some pocket money.","\u201CGranny gave me a dringuelle.\u201D"],["Septante","Seventy. The French need \u201Csixty-ten\u201D.","\u201CI live at number septante-sept.\u201D"],["Goesting","A craving. Impossible to translate.","\u201CI have goesting for fries.\u201D"],["Loque","A cloth to clean with.","\u201CGive the windscreen a wipe with a loque.\u201D"],["Amai","A \u201Cwow\u201D for every occasion.","\u201CAmai, what a traffic jam!\u201D"],["Zinneke","A mongrel dog, or a proudly mixed Brusseler.","\u201CMe? A pure zinneke.\u201D"],["En stoemelings","On the sly.","\u201CHe took the hard shoulder en stoemelings.\u201D"],["Fritkot","The fries stand. A national monument.","\u201CSee you at the fritkot.\u201D"],["GSM","A mobile phone. Nobody says \u201Cmobile\u201D.","\u201CPut down your GSM when you drive.\u201D"],["Non, peut-\xEAtre!","\u201CNo, maybe!\u201D It means: yes, of course.","\u201CWant some fries?\u201D \u201CNon, peut-\xEAtre!\u201D"],["Oui, sans doute!","\u201CYes, no doubt!\u201D It means: absolutely not.","\u201CAre the works finished?\u201D \u201COui, sans doute!\u201D"],["Allez","Come on. Or: go. Or: really?","\u201CAllez, drive!\u201D"],["Carabistouille","A tall tale, pure nonsense.","\u201CWorks finished tomorrow? Carabistouille!\u201D"],["Tirer son plan","\u201CPull your plan\u201D: sort it out yourself.","\u201CThe GPS is dead, tire ton plan.\u201D"],["An egg to peel","To have a bone to pick with someone.","\u201CI have an egg to peel with these roadworks.\u201D"]],msg:{"crash.hole":["Pothole! Bent rim","Potverdekke, a hole!","The hen is not amused"],"crash.works":["Right into the roadworks!","That lane was closed, you know\u2026"],"crash.acc":["Pile-up!","One more accident"],"crash.car":["Bumped! Insurance papers?","Ouch, the bodywork","That will be expensive"],"crash.truck":["Into the lorry!","He never saw you"],"crash.panne":["The broken-down car!","On the hard shoulder, really?"],"crash.amb":["You blocked the ambulance!"],"crash.pepe":["You hit grandpa!","Grandpa won\u2019t move over"],"crash.tracteur":["Into the tractor!"],"crash.insere":["Cut up! And he braked too","Priority from the right, he said","He merged\u2026 into your bonnet"],"crash.speeder":["Rammed by the dikkenek!"],"crash.caravan":["The caravan got you!"],"crash.convoi":["Into the giant fries!"],"crash.boss":["Flattened by the roadworks!"],"crash.bcone":["A roadworks cone!"],"crash.baril":["A barrel of tar!"],"crash.boar":["The boar had right of way!"],"crash.chou":["Slipped on a sprout!"],"crash.velo":["Pardon, meneer!"],shield:["Saved by your fries!"],storm:["FRIES STORM!"],fly:["Lift-off!"],tunnel:["Tunnel: fingers crossed"],fog:["Fog! Can\u2019t see a thing"],boar:["Wild boar!"],choux:["Brussels sprouts!"],ice:["Ice!"],bau:["Fined: that\u2019s not a lane!"],"grease.hit":["Deep-fried road hog!","Off into the scenery!","One portion of hog, to go!"],"grease.amb":["Not on the ambulance!"],"flash.bau":["Caught on the hard shoulder!"],"flash.cam":["Caught at {n} km/h!"],"flash.ok":["Camera passed, good as gold"],"toll.hint":["Take the green gate"],"toll.ok":["Through!"],"toll.no":["Gate closed!"],"amb.ok":["The ambulance says thanks!"],"got.frite":["Cone! Shield ready"],"got.frite3":["3 cones: storm ready!"],"got.gaufre":["Waffle! With cream"],"got.roadstar":["Rocket on board!"],"got.praline":["ODIN MODE!","ALL-FATHER!"],"got.speculoos":["Speculoos! Until your next crash"],"got.pistolet":["A filled roll! +1 life"],"got.mayo":["Mayo! Everything sticks, till you crash"],"bonus.count":["{n} {item}!"],"cp.clean":["{city} without a scratch!"],"cp.pass":["{city}, keep going"],"sprint.border":["Final stretch!"],"sprint.city":["{city} is in sight!"],insere:["Merging without looking!","He thinks he has priority!","Indicators? Optional extra!"],pousse:["Pardon me!","A little nudge!","Budge up, mate!"],"pousse.out":["Into the verge!"],"pousse.fou":["Road hog down!","Return to sender!"],"canette.ok":["Cheers, now move over!","He got the message","Home delivery!"],"canette.non":["Clang! Didn\u2019t feel a thing"],"canette.pv":["And the police saw it all!","Littering: fined!"],"insere.ok":["Cut-in dodged!","Nicely spotted!"],"insere.sage":["He gave way. A miracle!"],"speeder.right":["Overtaken on the right!"],"speeder.left":["And no indicator!"],"boss.dead":["ROADWORKS FINISHED! +{n}"],"boss.half":["Sticky all over!","Five more toffees!"],ravito:["Last fries before roadworks!"],canon:["BABELUTTE CANNON!"],"fin.sante":["Sant\xE9, mate!","Engine off. Sant\xE9!"],"boss.storm":["Full load of fries!"],"boss.back":["It\u2019s reversing!"],"boss.star":["Praline beats digger!"],"say.hog":["Road hog behind! Drop the fat!"],"say.near5":["Close calls are your thing"],"say.mult5":["\xD75! Oufti!"],"say.clean":["Not a scratch: well done"],"say.noholes":["No potholes. In Belgium!"],"say.holes3":["Your hen collection is growing"],"say.flash2":["Two photos! Want the album?"],"say.amb3":["Three ambulances: good manners"],"say.amb5":["Five! The hospital thanks you"]},bossName:"The Eternal Roadworks",bossHint:"Line up behind it: the cannon fires by itself",news:{1:"Watch the slip roads: they cut right in front of you. And Grandpa drives at 60.",2:"A road hog on your bumper? Drop the frying fat.",3:"Caravans and sprout lorries. Speculoos and mayo last until you crash.",4:"Fog, ice and wild boar. Good luck.",5:"Oversized loads. And something very big at the end."},radioName:"Traffic news",radio:{all:["Brussels Ring: traffic jam reported since 1997.","A pothole was filled this morning. Police are investigating.","Roadworks all along the line. Finished in 2041, maybe.","A driver found a road without roadworks. He is expected at the clinic.","A wild hen was spotted in a pothole. Take care.","Weather: showers, then a downpour, then showers.","Wanted: \u201Cend of works\u201D signs. No witnesses.","A waffle lorry has broken down. Please do not stop. Too late.","The hard shoulder is not an overtaking lane. Not even for you.","Andalouse sauce shortage at rest areas. The crisis team is meeting.","A dikkenek in a black car is overtaking everyone. He is late for nothing.","Six ministers of Mobility held a meeting. They set a date for the next meeting."],bxl:["Brussels tunnel: the ceiling panel is still up. Good news.","The Ring is clear! Sorry, wrong sheet."],mons:["The Doudou is out. The dragon was seen near the motorway.","Binche: the Gilles demand their own lane."],val:["Last fritkot before France. Stock up on mayonnaise.","The customs officers are bored. Give them a smile."],liege:["Downpour on the E40. Wipers at full speed.","Someone in Li\xE8ge saw the sun. He is in shock."],ard:["A wild boar is hitch-hiking to Arlon.","Dense fog. The fir trees are gone, the boar are not."],anv:["Port of Antwerp: a container of fries fell onto the E19.","The caravans are back from holiday. Good luck."]},vms:{all:[["ROADWORKS","UNTIL 2041"],["RING","JAM SINCE 1997"],["POTHOLES","FOR 12 KM"],["RAIN","TOMORROW TOO"],["FRIES","IN 500 M"],["CAUTION","HENS ON THE ROAD"],["ROAD IN GOOD STATE","(JUST KIDDING)"],["DON\u2019T PANIC","THIS IS NORMAL"],["SLOW DOWN","OR DON\u2019T"],["HOLD ON TO","YOUR WHEELS"],["ROAD HOGS","IN YOUR MIRROR"],["DIVERSION","OF THE DIVERSION"]],bxl:[["TUNNEL","FINGERS CROSSED"]],mons:[["DOUDOU","ON SUNDAY"]],val:[["FRANCE","ALMOST"]],liege:[["NATIONAL","DOWNPOUR"]],ard:[["WILD BOAR","FOR 20 KM"]],anv:[["ETERNAL ROADWORKS","STRAIGHT ON"]],fr:[["TOLL","LEFT, RIGHT\u2026"]],de:[["ENDE","TEMPOLIMIT"]],lux:[["FUEL","CHEAPER HERE"]],nl:[["PAS OP","FIETSERS"]]},end:{none:["Stage complete. The roadworks are still there.","You made it! The fritkot was still open.","Well driven. The GPS applauds."],fr:["Welcome to France! The potholes stayed at the border.","You pay tolls here. But it\u2019s smooth."],de:["Willkommen! The road is so smooth it\u2019s almost boring.","No limit in Germany. Enjoy."],lux:["Welcome to Luxembourg. Fill up, you\u2019ll be back.","Even jerrycans make a profit here."],nl:["Welkom! Cyclists are always right here.","The road is flat. So is the caravan."]},guy:["Pfff\u2026 the Ring.","The roadworks? Since 1997.","Fancy some fries?","Is it moving? No.","Sant\xE9!","It\u2019s going to rain, mark my words.","I\u2019m not moving from here.","Did you see that dikkenek?"],over:["The tow truck is coming. In two hours.","The mechanic said \u201Camai\u201D and smiled.","An accident form, in three languages.","Titine has seen worse. But not much."]};var ex="2.4.0",um="MikabouX",tx="mb.technogeek@atomicmail.io",nx="mikaboux.github.io/belgian-roads/confidentialite.html",ho={fr:gf,nl:V1,en:W1},B=gf,Le=n=>document.getElementById(n),Re=()=>rn;var fo=(n,e)=>e?n.replace(/\{(\w+)\}/g,(t,i)=>e[i]===void 0?"":e[i]):n,Ki=n=>Math.round(n).toLocaleString(B.code==="en"?"en-GB":B.code==="nl"?"nl-BE":"fr-BE").replace(/\u202f/g,"\xA0"),bf=window.BRNative,iE={pause:'<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>',back:'<path d="M15.5 3.5 7 12l8.5 8.5 2-2L11 12l6.5-6.5z"/>',gear:'<path d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.5 7.5 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.5 7.5 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.5 7.5 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.5 7.5 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/>',car:'<path d="M5 11 6.7 6.6A2.5 2.5 0 0 1 9 5h6a2.5 2.5 0 0 1 2.3 1.6L19 11a2 2 0 0 1 2 2v5h-2v2h-3v-2H8v2H5v-2H3v-5a2 2 0 0 1 2-2zm2.2 0h9.6l-1.3-3.4a.8.8 0 0 0-.7-.6H9.2a.8.8 0 0 0-.7.6zM6.5 16a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm11 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/>',book:'<path d="M4 4h6a3 3 0 0 1 2 .8A3 3 0 0 1 14 4h6v15h-6a2 2 0 0 0-2 1.5A2 2 0 0 0 10 19H4zm2 2v11h4c.4 0 .7 0 1 .2V7a1 1 0 0 0-1-1zm12 0h-4a1 1 0 0 0-1 1v10.200c.3-.2.6-.2 1-.2h4z"/>',map:'<path d="M9 3 3 5.500v15.500l6-2.500 6 2.500 6-2.500V3l-6 2.500zm1 2.600 4 1.700v11.100l-4-1.700zM5 6.800l3-1.300v11.200l-3 1.300zm14 10.400-3 1.300V7.300l3-1.300z"/>',lock:'<path d="M7 10V8a5 5 0 0 1 10 0v2h1.500v11h-13V10zm2.200 0h5.600V8a2.800 2.800 0 0 0-5.600 0z"/>',star:'<path d="m12 2 3 6.600 7.100.8-5.300 4.800 1.500 7L12 17.600 5.700 21.200l1.500-7L1.900 9.400 9 8.600z"/>',wheel:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4.200a5.800 5.800 0 1 1 0 11.600 5.800 5.800 0 0 1 0-11.600zm0 2.300a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z"/>',left:'<path d="M15.500 3.500 7 12l8.500 8.500 2-2L11 12l6.500-6.500z"/>',right:'<path d="m8.500 3.500 8.500 8.500-8.500 8.500-2-2L13 12 6.500 5.500z"/>',check:'<path d="m9.500 18.500-6-6 2.200-2.200 3.800 3.800L18.300 5.300l2.200 2.200z"/>',radio:'<path d="m17.500 2 .8 1.900L10 7h10v13H4V8.300L17.500 2zM8 11a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zm6 1v2h4v-2zm0 4v2h4v-2z"/>',loop:'<path d="M12 5V2l5 4-5 4V7a5 5 0 1 0 5 5h2.200A7.200 7.200 0 1 1 12 5z"/>',up:'<path d="M3.500 15.500 12 7l8.500 8.500-2 2L12 11l-6.500 6.500z"/>'},Rn=(n,e="")=>`<svg class="ic ${e}" viewBox="0 0 24 24" aria-hidden="true">${iE[n]}</svg>`,_i=(n,e="")=>`<img class="${e}" src="img/${n}.webp" alt="" draggable="false">`,sE=(n,e="")=>`<span class="stars ${e}" role="img" aria-label="${lf(n)}/3">${[0,1,2].map(t=>Rn("star",n[t]?"on":"")).join("")}</span>`,Ut=(n,e,t="",i="")=>`<button class="btn ${t}" data-a="${n}">${i?Rn(i):""}<span>${e}</span></button>`,bm=n=>`<span class="plate ${n.ring?"ring":""}">${n.route}</span>`,ix=n=>`<span class="cubs">${_i("cub")}<b>${Ki(n)}</b></span>`,sc=n=>n.k==="crash"?B.obj.crash[n.n]:fo(B.obj[n.k],{n:n.n}),An=null,Sf=null,vf=0,Mn=0,Mr=0,po=0,ri=null,vm=[],ym=[],_m=!1,rE=()=>_m;function ai(n,e,t={}){let i=An===n;An=n,_m=!!t.opaque,Le("screen").className="scr-"+n+(t.opaque?" opaque":""),Le("screen").innerHTML=e,Le("screen").hidden=!n,Le("hud").hidden=!!n,i||(Le("screen").scrollTop=0),Ef();let s=Le("screen").querySelector("[data-focus]");s&&matchMedia("(hover:hover)").matches&&s.focus({preventScroll:!0})}function Mm(n){Sf=!0;let e=Le("sheet");e.innerHTML=`<div class="card">${n}</div>`,e.hidden=!1}function Ef(){Sf=null,Le("sheet").hidden=!0,Le("sheet").innerHTML=""}var mo=(n,e="",t="home")=>`<header class="bar"><button class="round" data-a="${t}" aria-label="${B.ui.back}">${Rn("back")}</button><h2>${n}</h2>${e}</header>`;function co(){l.mode!=="title"&&aa(wt(["mons","val","anv","bxl"])),Ye.mode="game",rc(),_r(!1),yn("accueil");let n=Sm(),e=Ql()>0;ai("title",`<div class="logo"><div class="posts"></div><div class="sign"><span class="plate">E40</span><h1>Belgian<br>Roads</h1><p>${B.ui.tagline}</p></div></div><div class="grow"></div>
   <div class="menu"><div class="langs" role="group" aria-label="${B.ui.language}">${Object.keys(ho).map(t=>`<button data-a="lang:${t}" class="${B.code===t?"on":""}" lang="${t}">${t.toUpperCase()}</button>`).join("")}</div>
   <button class="btn go" data-a="map" data-focus><span>${B.ui.play}</span><small>${e?B.ui[n.tour?"tour2":"tour1"]+" \xB7 "+B.levels[Bn[n.level].id].from+" \u2192 "+B.levels[Bn[n.level].id].to:B.levels.bxl.name}</small></button>
   <div class="row3">${Ut("garage",B.ui.garage,"blue","car")}${Ut("album",B.ui.album,"blue","book")}${Ut("settings",B.ui.settings,"blue","gear")}</div>
   <div class="foot">${ix(Re().cubs)}<span class="cubs">${Rn("star","on")}<b>${Ql()}</b></span><span>${B.ui.best} <b>${Ki(Re().best)}</b></span></div></div>`)}function Sm(){for(let n of[0,1])for(let e=0;e<6;e++)if(xs(e,n)&&!gs(e,n)[0])return{level:e,tour:n};return{level:0,tour:xs(0,1)?1:0}}function hm(){l.mode!=="title"&&aa("mons"),Ye.mode="game",_r(!1),yn("accueil");let n=xs(0,1),e=Sm(),t=cf(),i=s=>{let r=Bn[s],a=B.levels[r.id],o=xs(s,Mn),c=gs(s,Mn),u=e.level===s&&e.tour===Mn;return`<button class="stage ${o?"":"off"} ${u?"cur":""}" data-a="stage:${s}" style="--sky:url(img/sky_${r.id}${Mn?"2":""}.webp)"><i class="dot"></i><span class="pan"><span class="top">${bm(r)}<b>${a.from} \u2192 ${a.to}</b></span><small>${a.name}</small>${o?sE(c):`<span class="lk">${Rn("lock")}</span>`}</span></button>`};ai("map",mo(B.ui.map,`<span class="cubs">${Rn("star","on")}<b>${Ql()}</b></span>`)+`<div class="tabs"><button data-a="tour:0" class="${Mn?"":"on"}">${B.ui.tour1}</button><button data-a="tour:1" class="${Mn?"on":""} ${n?"":"off"}">${n?"":Rn("lock")}${B.ui.tour2}</button></div>
   <div class="route">${[0,1,2,3,4,5].map(i).join("")}</div>
   <button class="stage end ${t?"":"off"}" data-a="endless" style="--sky:url(img/sky_bxl.webp)"><span class="pan"><span class="top">${Rn("loop")}<b>${B.ui.endless}</b></span><small>${t?B.ui.endlessSub:B.ui.needEndless}</small>${t?Re().bestEndless?`<span class="rec">${B.ui.best} ${Ki(Re().bestEndless)}</span>`:"":`<span class="lk">${Rn("lock")}</span>`}</span></button>`,{opaque:!0})}function aE(n){if(!xs(n,Mn)){en("no"),fi(B.ui.needStage);return}let e=Bn[n],t=B.levels[e.id],i=gs(n,Mn),s=ra(n,Mn),r=Mn===0&&B.news[n];Mm(`<div class="hero" style="background-image:url(img/sky_${e.id}${Mn?"2":""}.webp)"><div class="mini">${bm(e)}<b>${t.to}</b><em>${e.km}</em></div></div><h3>${t.name}</h3><p>${t.sub}</p>
   <ul class="objs">${[B.obj.finish,sc(s[0]),sc(s[1])].map((a,o)=>`<li class="${i[o]?"on":""}">${Rn("star")}${a}</li>`).join("")}</ul>${r?`<p class="news">${Rn("radio")}<span>${r}</span></p>`:""}
   <div class="two">${Ut("close",B.ui.back,"ghost")}${Ut("go:"+n,B.ui.play,"yellow")}</div>`)}function oo(){l.mode!=="title"&&aa("mons"),_r(!1),yn("accueil"),Ye.mode="garage",An!=="garage"&&(Mr=Math.max(0,Si.findIndex(r=>r.id===Re().car)));let n=Si[Mr],e=B.veh[n.id],t=Re().cars.includes(n.id),i=sx(n);Ye.vehicle=n.id,Ye.paint=ta[i];let s=n.price-Re().cubs;ai("garage",mo(B.ui.garage,ix(Re().cubs))+`<div class="grow"></div><button class="round arrow l" data-a="gar:-1" aria-label="\u2190">${Rn("left")}</button><button class="round arrow r" data-a="gar:1" aria-label="\u2192">${Rn("right")}</button>
   <div class="panel"><div class="dots">${Si.map((r,a)=>`<i class="${a===Mr?"on":""}"></i>`).join("")}</div><h3>${e.n}</h3><p>${e.d}</p><p class="perk">${Rn("check")}${e.p}</p>
   ${t?`<div class="paints" role="group" aria-label="${B.ui.color}">${ta.map((r,a)=>`<button data-a="paint:${a}" style="--c:${r}" class="${a===i?"on":""}" aria-label="${B.ui.color} ${a+1}"></button>`).join("")}</div>${n.id===tn.avec?`<div class="cans">${_i("canette")}<p><b>${fo(B.ui.canStock,{n:Re().cans})}</b><small>${B.ui.canPrice}</small></p>${[1,tn.bac].map(r=>`<button class="${Re().cubs<Math.min(r,tn.max-Re().cans)*tn.prix||Re().cans>=tn.max?"dis":""}" data-a="cans:${r}"><b>+${r}</b><span>${_i("cub")}${Ki(r*tn.prix)}</span></button>`).join("")}</div>`:""}${Re().car===n.id?Ut("home",B.ui.used,"green","check"):Ut("drive",B.ui.use,"yellow")}`:`<button class="btn ${s>0?"dis":"yellow"}" data-a="buy"><span>${B.ui.buy}</span>${_i("cub")}<b>${Ki(n.price)}</b></button>${s>0?`<p class="sub">${fo(B.ui.missing,{n:Ki(s)})}</p>`:""}`}</div>`)}var sx=n=>Re().paint[n.id]===void 0?n.paint:Re().paint[n.id];function rc(){let n=Si.find(e=>e.id===Re().car);return Ye.vehicle=n.id,Ye.paint=ta[sx(n)],n}function X1(){l.mode!=="title"&&aa("mons"),_r(!1),yn("accueil");let n=B.words,e=Re().folk,t=Re().words;ai("album",mo(B.ui.album)+`<div class="tabs"><button data-a="tab:0" class="${vf?"":"on"}">${B.ui.albumFolk} <small>${e.length}/${If.length}</small></button><button data-a="tab:1" class="${vf?"on":""}">${B.ui.albumWords} <small>${t.length}/${Pf}</small></button></div>`+(vf?`<div class="words">${n.map((i,s)=>t.includes(s)?`<article><h4>${i[0]}</h4><p>${i[1]}</p><p class="ex">${i[2]}</p></article>`:`<article class="off"><h4>${"\u2022".repeat(Math.min(9,i[0].length))}</h4><p>${B.ui.wordHint}</p></article>`).join("")}</div>`:`<div class="folk">${If.map(i=>{let s=e.includes(i);return`<button class="${s?"":"off"}" data-a="folk:${i}">${_i("folk_"+i)}<b>${s?B.folk[i].n:"?"}</b></button>`}).join("")}</div>`),{opaque:!0})}function oE(n){if(!Re().folk.includes(n)){fi(B.ui.folkHint);return}let e=B.folk[n];Mm(`<div class="fig">${_i("folk_"+n)}</div><h3>${e.n}</h3><p>${e.d}</p>${Ut("close",B.ui.close,"yellow")}`)}var uo="title";function fm(){let n=Re(),e=(r,a,o)=>`<div class="seg">${o.map(([c,u])=>`<button data-a="set:${r}:${c}" class="${String(a)===String(c)?"on":""}" aria-pressed="${String(a)===String(c)}">${u}</button>`).join("")}</div>`,t=[["1",B.ui.on],["0",B.ui.off]],i=(r,a,o="")=>`<div class="line"><span>${r}${o?`<small>${o}</small>`:""}</span>${a}</div>`,s=(r,a,o)=>`<label class="line"><span>${o}</span><input type="range" min="0" max="1" step=".05" value="${a}" data-k="${r}" style="--v:${a*100}%"></label>`;ai("settings",mo(B.ui.settings,"","setback")+`<div class="list">${i(B.ui.language,e("lang",B.code,Object.values(ho).map(r=>[r.code,r.label])))}${s("music",n.music,B.ui.music)}${s("sound",n.sound,B.ui.sounds)}
   ${i(B.ui.vibration,e("vib",n.vib?1:0,t))}${i(B.ui.quality,e("quality",n.quality,[["auto",B.ui.qAuto],["low",B.ui.qLow],["medium",B.ui.qMedium],["high",B.ui.qHigh]]))}${i(B.ui.calm,e("calm",n.calm?1:0,t),B.ui.calmSub)}${i(B.ui.buttons,e("buttons",n.buttons?1:0,t),B.ui.buttonsSub)}
   <div class="col">${Ut("how",B.ui.howto,"blue")}${uo==="title"?Ut("tuto",B.ui.tutorial,"blue"):""}${Ut("about",B.ui.about,"blue")}${uo==="title"?Ut("reset",B.ui.reset,"ghost red"):""}</div></div>`,{opaque:!0})}function lE(){let n=(e,t)=>`<li>${e==="bau"?'<span class="bau"></span>':_i(e)}<span><b>${t[0]}</b>${t[1]}</span></li>`;ai("how",mo(B.ui.howto,"","settings")+`<div class="list"><div class="swipes"><div><i class="h"></i><span>\u2190 \u2192</span></div><div><i class="v"></i><span>\u2191 \u2193</span></div></div><h3>${B.ui.objects}</h3><ul class="items">${Object.entries(B.items).map(([e,t])=>n(e,t)).join("")}</ul><h3>${B.ui.dangers}</h3><ul class="items">${Object.entries(B.dangers).map(([e,t])=>n(e,t)).join("")}</ul></div>`,{opaque:!0})}function cE(){ai("about",mo(B.ui.about,"","settings")+`<div class="list text"><p>${B.ui.aboutText}</p><h3>${B.ui.privacy}</h3><p>${B.ui.privacyText}</p><p>${bf?nx:`<a href="confidentialite.html" target="_blank" rel="noopener">${B.ui.privacyLink}</a>`}</p><h3>${B.ui.editor}</h3><p>${um}, ${B.ui.country}<br>${tx}</p><h3>${B.ui.creditsT}</h3><p>${fo(B.ui.credits,{who:um})}</p><p class="sub">${B.ui.version} ${ex}</p></div>`,{opaque:!0})}var Sr=null;function Em(n){yr(),en("tap"),po=0,vm=[],ym=[],Sr=null,Ye.mode="game";let e=rc();ai("",""),n(e),Le("screen").hidden=!0,Le("hud").hidden=!1,_r(!1),mx(),Le("msgs").innerHTML="",Am()}var rx=()=>Kl()?Re().cans:0;function ic(n,e=Mn){ri={level:n,tour:e},Em(t=>Bf({level:n,tour:e,perk:t.perk,cans:rx(),tutorial:!Re().tut&&n===0&&e===0})),yn("route"),l.sky==="pluie"&&ac(0),l.tut?gx("right"):wm()}function wm(){let n=B.levels[l.lv.id],e=Le("intro");e.innerHTML=`<div class="mini">${bm(l.lv)}<b>${l.endless?B.ui.endless:n.to}</b>${l.endless?"":`<em>${l.lv.km}</em>`}</div>${l.endless?"":`<ul>${ra(l.level,l.tour).map(t=>`<li>${Rn("star")}${sc(t)}</li>`).join("")}</ul>`}`,e.className="",e.offsetWidth,e.className="on"}function dm(){if(!cf()){en("no"),fi(B.ui.needEndless);return}ri={endless:!0},Em(n=>Gf({perk:n.perk,cans:rx()})),yn("route"),wm()}function pm(){let n=Bn[ri.level].bonus;Em(()=>Hf(n)),yn("kermesse");let e=B.bonus[n],t=Le("intro");t.innerHTML=`<div class="mini green"><span class="plate">${vs[n].route}</span><b>${e.name}</b></div><p>${e.sub}</p>`,t.className="",t.offsetWidth,t.className="on"}function Er(){l.mode==="play"&&(Ti("pause"),Ye.mode="aire",_r(!0),uo="pause",ax())}function ax(){Ye.mode="aire",ai("pause",`<div class="bubble" id="bubble">${B.guy[0]}</div><div class="grow"></div><div class="panel"><h2>${B.ui.pause}</h2>${!l.bonus&&!l.endless?`<ul class="objs small">${ra(l.level,l.tour).map(n=>{let e=n.k==="crash"||n.k==="holes"||n.k==="flash",t=Co(n);return`<li class="${t?"on":""}">${Rn("star")}${sc(n)}<em>${e?t?"":l.st[n.k]:Math.min(n.n,Math.floor(l.st[n.k]))+"/"+n.n}</em></li>`}).join("")}</ul>`:""}${Ut("resume",B.ui.resume,"yellow")}<div class="two">${Ut("settings",B.ui.settings,"blue","gear")}${Ut("restart",B.ui.restart,"blue","loop")}</div>${Ut("map",B.ui.quit,"ghost")}<p class="sub">${B.ui.beer}</p></div>`)}function ox(){Ye.mode="game",ai("",""),Le("screen").hidden=!0,Le("hud").hidden=!1,_r(!1),mf(),Ti("play"),l.player.inv=Math.max(l.player.inv,1.2),Am()}function ac(n){let e=Re().words;if(n===void 0){let t=[...Array(Pf).keys()].filter(i=>!e.includes(i));if(!t.length)return;n=wt(t)}e.includes(n)||(e.push(n),vm.push(n),Nn())}function yf(n,e,t=700){if(!n)return;let i=performance.now();(function s(){let r=kt((performance.now()-i)/t,0,1);n.textContent=Ki(e*(1-(1-r)**3)),r<1&&n.isConnected&&requestAnimationFrame(s)})()}var Tm=()=>ym.slice(-2).map(n=>`<div class="gift">${_i("folk_"+n)}<span><small>${B.ui.newFolk}</small><b>${B.folk[n].n}</b></span></div>`).join("")+vm.slice(-1).map(n=>`<div class="gift word"><span><small>${B.ui.newWord}</small><b>${B.words[n][0]}</b>${B.words[n][1]}</span></div>`).join("");function lx(){let{level:n,tour:e}=ri,t=Bn[n],i=ra(n,e),s=[1,Co(i[0])?1:0,Co(i[1])?1:0],r=gs(n,e),a=of(n,e),o=0;s.forEach((x,y)=>{x&&!r[y]&&(o+=e?80:50)}),Re().stars[a]=s.map((x,y)=>x||r[y]?1:0),ac();let c=po+o;Re().cubs+=c;let u=Math.round(l.score),f=u>(Re().score[a]||0)&&(Re().score[a]||0)>0;Re().score[a]=Math.max(u,Re().score[a]||0),Re().best=Math.max(Re().best,u),Nn(),yn(null),yn("gagne"),Qt(0,6,24,"confetti",90),fe("vib",[80,60,80]);let p=n===5&&e===0&&!r[0],d=t.country,h=n<5||xs(0,1)&&e===0;ai("result",`<div class="grow"></div><div class="panel"><p class="kick">${B.levels[t.id].from} \u2192 ${B.levels[t.id].to}</p><h2>${p?B.ui.final:d?B.ui.border:B.ui.done}</h2><p>${p?B.ui.finalSub:wt(B.end[d||"none"])}</p><div class="big">${[0,1,2].map(x=>`<i class="${s[x]?"on":r[x]?"old":""}" style="--d:${.25+x*.32}s">${Rn("star")}</i>`).join("")}</div>
   <ul class="objs small">${i.map((x,y)=>`<li class="${s[y+1]?"on":""}">${Rn("star")}${sc(x)}</li>`).join("")}</ul><div class="sums"><div><small>${B.ui.score}${f?" \xB7 "+B.ui.newBest:""}</small><b id="cs">0</b></div><div><small>${B.ui.cub}</small><b><span id="cc">0</span>${_i("cub")}</b></div></div>${Tm()}
   ${t.bonus?Ut("bonus",B.ui.bonusGo+(B.code==="fr"?"\xA0: ":": ")+B.bonus[t.bonus].name,"yellow"):h?Ut("next",B.ui.next,"yellow"):Ut("map",B.ui.toMap,"yellow")}<div class="two">${Ut("restart",B.ui.again,"blue","loop")}${Ut("map",B.ui.map,"blue","map")}</div></div>`),yf(Le("cs"),u),yf(Le("cc"),c),s.forEach((x,y)=>{x&&setTimeout(()=>An==="result"&&en("star"),260+y*320)})}function cx(){let n=l.bonus,e=B.bonus[n.kind],t=n.n*2;Re().cubs+=t,ac(),Nn(),yn(null),yn("gagne");let i=ri.level<5||ri.tour===0&&xs(0,1);ai("result",`<div class="grow"></div><div class="panel"><h2>${B.ui.bonusDone}</h2><p>${fo(B.ui.bonusEarn,{n:n.n,item:e.item})}</p><div class="haul">${_i(vs[n.kind].item)}<b>\xD7${n.n}</b><span>=</span>${_i("cub")}<b id="cc">0</b></div>${Tm()}${i?Ut("next",B.ui.next,"yellow"):Ut("map",B.ui.toMap,"yellow")}<div class="two">${Ut("bonusagain",B.ui.again,"blue","loop")}${Ut("map",B.ui.map,"blue","map")}</div></div>`),yf(Le("cc"),t)}var mm=!1;function ux(){let n=!l.continued,e=Math.round(l.score),t=!1;l.endless&&e>Re().bestEndless&&(t=Re().bestEndless>0,Re().bestEndless=e),Re().best=Math.max(Re().best,e),n||wf(),Nn(),yn(null),yn("perdu"),fe("vib",[60,60,200]),ai("over",`<div class="grow"></div><div class="panel"><h2>${B.ui.over}</h2><p>${wt(B.over)}</p><div class="sums"><div><small>${t?B.ui.newBest:B.ui.score}</small><b id="cs">0</b></div><div><small>${l.endless?B.ui.distance:B.ui.cub}</small><b>${l.endless?Ki(l.dist)+" m":Ki(po)+_i("cub")}</b></div></div>${n?"":Tm()}
   ${n?Ut("continue",B.ui.contFree,"yellow")+`<p class="sub">${B.ui.contOnce}</p>`:Ut("restart",B.ui.again,"yellow","loop")}<div class="two">${n?Ut("restart",B.ui.restart,"blue","loop"):Ut("garage",B.ui.garage,"blue","car")}${Ut("map",B.ui.giveUp,"blue")}</div></div>`),yf(Le("cs"),e)}function wf(){mm||(mm=!0,Re().cubs+=po,po=0,Nn())}var Yn={},nc=(n,e)=>{Yn[n]!==e&&(Yn[n]=e,Le(n).textContent=e)},yi=(n,e,t)=>{let i=n+e;Yn[i]!==t&&(Yn[i]=t,Le(n).classList.toggle(e,t))},lo=(n,e,t)=>{let i=n+e;Yn[i]!==t&&(Yn[i]=t,Le(n).style.setProperty(e,t))};function Am(){for(let e in Yn)delete Yn[e];mm=!1,Rm(),hx();let n=l.bonus;Le("hud").classList.toggle("bonus",!!n),Le("dest").textContent=n||l.endless?"":B.levels[l.lv.id].to,Le("hudItem").src="img/"+(n?vs[n.kind].item:"cub")+".webp",Le("ticks").hidden=!!n||l.endless,Le("radio").className="",Le("boss").hidden=!0,Le("btns").hidden=!Re().buttons,Le("gear").setAttribute("aria-label",B.ui.kmh),Cm()}function Rm(){Le("lives").innerHTML=l.bonus?"":[...Array(Math.max(l.maxLives,l.lives))].map((n,e)=>Rn("wheel",e<l.lives?"on":"")).join("")}function hx(){let n=l.cornets;Le("kC").dataset.n=Math.min(3,n),Le("nC").textContent=n,Le("kC").classList.toggle("ready",n>=3),Le("nR").textContent=l.roadstars,Le("kR").classList.toggle("ready",l.roadstars>0),Le("kC").classList.toggle("has",n>0),Le("skills").hidden=!!l.bonus}function Cm(){nc("score",Ki(l.score)),nc("mult","\xD7"+l.mult),yi("mult","hot",l.mult>1),lo("multB","--p",Math.round((l.mult>=5?6:l.multP)/6*100)+"%"),nc("nCub",l.bonus?l.bonus.n:l.st.cub),lo("prog","--p",(kt(Ro(),0,1)*100).toFixed(1)+"%"),nc("speed",_c()),yi("gear","g0",l.gear===0),yi("gear","g1",l.gear===1),yi("gear","g2",l.gear===2),nc("gname",B.ui.gears[l.gear]);let n=l.star>0?["praline",l.star/uc]:l.fly>0?["roadstar",l.fly/l.flyMax]:l.ravito?["mayo",kt((l.ravito.end-Rt())/(l.ravito.end-l.ravito.s0),0,1)]:null,e=n?n[0]:"";Yn.pw!==e&&(Yn.pw=e,Le("power").hidden=!n,n&&(Le("powerI").src="img/"+e+".webp")),n&&lo("power","--p",Math.round(n[1]*360)+"deg"),yi("bS","on",l.slowOn),yi("bM","on",l.mayo>0),yi("odin","on",l.star>0&&l.mode==="play");let t=Tc(),i=l.grease<=0,s=Kl(),r=(t?1:0)+(s?1:0);if((Yn.go!==t||Yn.bo!==s)&&(Yn.go=t,Yn.bo=s,Le("kG").hidden=!t,Le("kB").hidden=!s,Le("skills").classList.toggle("trois",r===1),Le("skills").classList.toggle("quatre",r===2)),s){let o=Rt();yi("kB","has",l.cans>0),yi("kB","ready",l.cans>0&&!l.fly&&(!!(l.boss&&l.boss.st!=="dead"&&Math.abs(l.boss.x-l.player.x)<3.5)||l.objs.some(c=>c.hit&&c.solid&&!c.ko&&c.type!=="works"&&c.type!=="acc"&&c.type!=="convoi"&&c.s>o+4&&c.s<o+55&&Math.abs(c.x-l.player.x)<1.6))),Yn.nb!==l.cans&&(Yn.nb=l.cans,Le("nB").textContent=l.cans)}t&&(yi("kG","has",i),yi("kG","ready",i&&!l.fly&&l.objs.some(o=>o.type==="speeder"&&!o.skid&&!o.ko&&!o.dead&&o.s<Rt()-7&&Math.abs(o.lane-l.player.lane)<2)),lo("kG","--p",Math.round((1-l.grease/na.wait)*100)+"%"));let a=l.boss;(!!a&&a.st!=="dead")===Le("boss").hidden&&(Le("boss").hidden=!(a&&a.st!=="dead")),a&&lo("boss","--p",Math.round(a.hp/a.max*100)+"%"),l.bau>.8?yi("bau","on",!0):yi("bau","on",!1),lo("bau","--p",Math.round(kt(l.bau/3.4,0,1)*100)+"%")}var fx=()=>Promise.all(["mir_ambulance","mir_speeder","cub","frite","roadstar","praline","speculoos","mayo","graisse"].map(n=>dx(n).decode().catch(()=>{}))),uE=()=>Le("mirror").getContext("2d"),xf=0,q1={},dx=n=>q1[n]||(q1[n]=Object.assign(new Image,{src:"img/"+n+".webp"}));function px(n){let e=Rt(),t=l.amb&&!l.amb.blocked&&(l.amb.warn>0||l.amb.s<e-1)?l.amb:null,i=!t&&l.objs.find(U=>U.type==="speeder"&&!U.dead&&!U.ko&&(U.warn>0||U.s<e-1)),s=t||i,r=l.mode==="play"&&!!s,a=Le("mirror");if(xf+=((r?1:0)-xf)*Math.min(1,n*9),a.style.opacity=xf,a.style.transform=`translateX(-50%) translateY(${(1-xf)*-34}px)`,!r)return;let o=uE(),c=320,u=104,f=performance.now()/1e3,p=l.player.x,d=u*.36,h=Kp(),x=U=>d+(u*1.04-d)*U,y=(U,q)=>c/2+(U-p)*(1.5+25*q),g=U=>11/(Math.max(0,U)+11),m=(U,q,V,Q)=>{o.beginPath(),o.moveTo(y(U,V),x(V)),o.lineTo(y(q,V),x(V)),o.lineTo(y(q,Q),x(Q)),o.lineTo(y(U,Q),x(Q)),o.closePath()};o.save(),o.scale(2,2),o.clearRect(0,0,c,u);let v=o.createLinearGradient(0,0,0,d);v.addColorStop(0,h[1]),v.addColorStop(1,h[3]),o.fillStyle=v,o.fillRect(0,0,c,d+1),o.fillStyle=Qp(),o.fillRect(0,d,c,u),o.fillStyle="#474b54",m(-7,7,0,1),o.fill();let T=s.warn>0?s.warn/(t?2:Ar.warn):0,b=s.warn>0?7+T*30:Math.max(0,(e-s.s)*(t?7/24:7/Ar.back)),M=g(b),E=s.lane,C=at[E],_=.62+.38*Math.sin(f*(t?17:13)),R=t?"92,160,255":"255,214,84";if(!s.skid){let U=o.createLinearGradient(0,x(M),0,u);U.addColorStop(0,`rgba(${R},${.55+.45*_})`),U.addColorStop(1,`rgba(${R},${.3+.45*_})`),o.fillStyle=U,m(C-1.65,C+1.65,M,1),o.fill()}o.fillStyle="#efece2";for(let U of[-6.85,3.48,6.85])m(U-.1,U+.1,0,1),o.fill();for(let U of[-3.5,0])for(let q=0;q<7;q++){let V=((q*9-f*26)%63+63)%63;m(U-.09,U+.09,g(V+4),g(V)),o.fill()}for(let U of l.objs)if(U.type==="grease"&&U.s<e){let q=(e-U.s)*.5,V=g(q),Q=g(Math.max(0,q-U.l*.5));o.fillStyle="#eda91f",o.beginPath(),o.ellipse(y(U.x,(V+Q)/2),(x(V)+x(Q))/2,1.75*(1.5+25*(V+Q)/2),Math.max(3,(x(Q)-x(V))/2),0,0,7),o.fill()}let P=6.6*(1.5+25*M),L=y(s.x,M),O=x(M),G=dx(t?"mir_ambulance":"mir_speeder");G.complete&&G.naturalWidth&&(o.save(),o.translate(L,O-P*.36),s.skid&&o.rotate(s.skid.r),o.drawImage(G,-P/2,-P/2,P,P),o.restore());let D=(U,q,V,Q)=>{let Y=o.createRadialGradient(U,q,0,U,q,V);Y.addColorStop(0,`rgba(${Q},1)`),Y.addColorStop(.3,`rgba(${Q},.55)`),Y.addColorStop(1,`rgba(${Q},0)`),o.fillStyle=Y,o.fillRect(U-V,q-V,V*2,V*2)};if(!s.skid)for(let U of[-1,1])D(L+U*P*.2,O-P*.24,P*(.16+.1*_),"255,248,214"),t&&U>0==!!(Math.floor(f*8)%2)&&D(L+U*P*.2,O-P*.62,P*.34,"70,140,255");o.restore()}var $1=0,Y1=0,hE={crash:3,storm:3,boss:3,got:2,cp:2,sprint:2,folk:1,say:1,flash:2,amb:2,insere:2,canette:2,pousse:2,grease:2,ravito:3,canon:3,fin:3};Et("msg",(n,e,t)=>{let i=n.split(".")[0],s=hE[i]||1,r;if(i==="folk")r=B.folk[n.slice(5)].m;else{let c=B.msg[n];if(!c)return;let u={...t};u.item&&(u.item=B.items[u.item]?B.items[u.item][0]:B.bonus[l.bonus.kind].item),u.city&&(u.city=fE(u.city)),u.n&&(u.n=Ki(u.n)),r=fo(wt(c),u)}if(performance.now()<$1&&s<Y1)return;$1=performance.now()+900,Y1=s;let a=Le("msgs");for(;a.children.length>1;)a.firstChild.remove();a.firstChild&&a.firstChild.classList.add("out");let o=document.createElement("div");o.className="m "+e,o.textContent=r,a.append(o),setTimeout(()=>o.remove(),1900)});var fE=n=>{let e=B.levels[l.lv.id];return n==="to"?e.to:n==="mid0"?e.mid[0]:e.mid[1]},cm=0;Et("pop",(n,e)=>{if(cm>5)return;cm++;let t=document.createElement("div");t.className="p "+(e||""),t.textContent=n;let[i,s]=Jp(l.player.x,1.8+l.player.lift*5,Rt()+1);t.style.left=kt(i,40,innerWidth-40)+"px",t.style.top=s+"px",Le("pops").append(t),setTimeout(()=>{t.remove(),cm--},850)});var j1;Et("radio",(n,e)=>{let t=Le("radio");t.querySelector("span").textContent=n==="news"?B.news[e]:wt([...B.radio.all,...B.radio[e]||[],...B.radio[e]||[]]),t.querySelector("b").textContent=B.radioName,t.className="on",clearTimeout(j1),j1=setTimeout(()=>t.className="",6200)});var Z1;function fi(n){let e=Le("toast");e.textContent=n,e.className="on",clearTimeout(Z1),Z1=setTimeout(mx,2200)}function mx(){Le("toast").className=""}Et("canette",n=>{Re().cans=n,Nn()});Et("skills",hx);Et("lost",()=>{for(let n of["bS","bM"])if(Le(n).classList.contains("on")){let e=Le(n);e.classList.remove("lost"),e.offsetWidth,e.classList.add("lost"),setTimeout(()=>e.classList.remove("lost"),700)}});Et("lives",()=>{Rm()});Et("impact",()=>{Le("intro").className="",requestAnimationFrame(()=>{Rm();let n=Le("lives");n.classList.remove("hit"),n.offsetWidth,n.classList.add("hit")})});Et("cub",()=>{po++});Et("mult",()=>{let n=Le("multB");n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump")});Et("folk",n=>{Re().folk.includes(n)||(Re().folk.push(n),ym.push(n),Nn(),setTimeout(()=>fi(B.folk[n].n),900))});Et("word",n=>ac(n));Et("boss",n=>{n==="start"?(yn("boss"),Le("bossN").textContent=B.bossName,Le("bossH").textContent=B.bossHint,Le("bossH").className="on",setTimeout(()=>Le("bossH").className="",5200)):yn(null)});Et("ravito",()=>yn("kermesse"));Et("leg",()=>{let n=B.levels[l.lv.id];fi(n.name),l.sky==="pluie"&&ac(0)});Et("vib",n=>{if(Re().vib)try{bf&&bf.vibrate?bf.vibrate(JSON.stringify([].concat(n))):navigator.vibrate&&navigator.vibrate(n)}catch{}});Et("mode",n=>{document.body.classList.toggle("cine",n==="finale"),(n==="leveldone"||n==="bonusdone")&&(Sr=[n,performance.now()+(l.fin?250:900)])});Et("dying",()=>{Sr=["dying",performance.now()+1500],yn(null)});var J1={right:"h r",left:"h l",up:"v u",down:"v d",cub:""};function gx(n){let e=Le("tut");if(n==="done"){Re().tut=!0,Nn(),e.innerHTML=`<p>${B.tut.done}</p>`,setTimeout(()=>{e.className="",l.mode==="play"&&wm()},1900);return}e.innerHTML=`${J1[n]?`<i class="hand ${J1[n]}"></i>`:_i("cub")}<p>${B.tut[n]}</p>`,e.className="on"}Et("tut",gx);var _f={home:co,map:hm,close:Ef,resume:ox,garage(){oo()},album:X1,how:lE,about:cE,next(){let n=ri.level<5?ri.level+1:0;ri.level===5?Mn=1:Mn=ri.tour,ic(n,Mn)},bonus:pm,bonusagain:pm,settings(){An==="title"&&(uo="title"),An==="pause"&&(uo="pause"),fm()},setback(){uo==="pause"?ax():co()},stage(n){aE(+n)},go(n){ic(+n)},endless:dm,tour(n){if(+n&&!xs(0,1)){en("no"),fi(B.ui.tour2Lock);return}Mn=+n,hm()},tab(n){vf=+n,X1()},folk:oE,restart(){wf(),ri.endless?dm():ic(ri.level,ri.tour)},continue(){Ye.mode="game",ai("",""),Le("screen").hidden=!0,Le("hud").hidden=!1,Sr=null,Wf(),Am(),yn(l.boss?"boss":l.ravito?"kermesse":"route")},cans(n){n=Math.min(+n,tn.max-Re().cans);let e=n*tn.prix;if(n<1){en("no"),fi(B.ui.canFull);return}if(Re().cubs<e){en("no"),fi(B.ui.notEnough);return}Re().cubs-=e,Re().cans+=n,Nn(),en("cling",1),oo()},gar(n){Mr=(Mr+ +n+Si.length)%Si.length,Ye.orbit=.5,oo()},paint(n){Re().paint[Si[Mr].id]=+n,Nn(),oo()},drive(){Re().car=Si[Mr].id,Nn(),en("good"),oo()},buy(){let n=Si[Mr];if(Re().cubs<n.price){en("no"),fi(B.ui.notEnough);return}Re().cubs-=n.price,Re().cars.push(n.id),Re().car=n.id,n.id===tn.avec&&!Re().cansGift&&(Re().cansGift=!0,Re().cans=tn.cadeau,setTimeout(()=>fi(B.ui.canNew),1900)),Nn(),en("buy"),Qt(l.player.x,3,11,"confetti",70),oo(),fi(B.ui.newCar)},lang(n){Mf(n),Re().lang=n,Nn(),co()},tuto(){Re().tut=!1,Mn=0,ic(0,0)},reset(){Mm(`<p>${B.ui.resetAsk}</p><div class="two">${Ut("close",B.ui.no,"blue")}${Ut("wipe",B.ui.yes,"red")}</div>`)},wipe(){nm(),Mn=0,rc(),co()},set(n,e){n==="lang"?(Mf(e),Re().lang=e):n==="quality"?(Re().quality=e,rf(e)):(Re()[n]=e==="1",n==="calm"&&(Ye.calm=Re().calm),n==="vib"&&Re().vib&&fe("vib",60)),Nn(),fm()}},gm=n=>typeof n=="string"?n.replace(/ ([!?:;»])/g,"\xA0$1").replace(/« /g,"\xAB\xA0"):Array.isArray(n)?n.map(gm):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,gm(t)])):n;ho.fr=B=gm(gf);function Mf(n){B=ho[n]||ho.fr,document.documentElement.lang=B.code,jp()}document.addEventListener("click",n=>{let e=n.target.closest("[data-a]");if(!e){Sf&&n.target.id==="sheet"&&Ef();return}yr();let[t,...i]=e.dataset.a.split(":");t!=="go"&&t!=="buy"&&t!=="gar"&&en("tap"),["map","garage","home"].includes(t)&&["over","pause","result"].includes(An)&&wf(),_f[t]&&_f[t](...i)});document.addEventListener("input",n=>{let e=n.target.dataset&&n.target.dataset.k;e&&(Re()[e]=+n.target.value,n.target.style.setProperty("--v",Re()[e]*100+"%"),yr(),tc(Re().music,Re().sound))});document.addEventListener("change",n=>{n.target.dataset&&n.target.dataset.k&&(Nn(),n.target.dataset.k==="sound"&&en("coin"))});window.brBack=()=>Sf?(Ef(),!0):An?An==="title"?!1:An==="pause"?(ox(),!0):An==="how"||An==="about"?(fm(),!0):An==="settings"?(_f.setback(),!0):(wf(),An==="over"||An==="result"?hm():co(),!0):(l.mode==="finale"?No():Er(),!0);window.brInsets=(n,e,t,i)=>{let s=document.documentElement.style;s.setProperty("--st",n+"px"),s.setProperty("--sr",e+"px"),s.setProperty("--sb",t+"px"),s.setProperty("--sl",i+"px")};window.brPause=()=>{Er(),lm()};window.brResume=()=>mf();var _n=null,Tf=Le("pad");Tf.addEventListener("pointerdown",n=>{yr(),No(),_n={id:n.pointerId,x:n.clientX,y:n.clientY,done:!1}},{passive:!0});Tf.addEventListener("pointermove",n=>{if(!_n||_n.id!==n.pointerId)return;let e=n.clientX-_n.x,t=n.clientY-_n.y,i=26;Math.abs(e)>i&&Math.abs(e)>Math.abs(t)*1.1?(Ai(Math.sign(e)),_n.x=n.clientX,_n.y=n.clientY,_n.done=!0,_n.h=1):Math.abs(t)>i*1.35&&Math.abs(t)>Math.abs(e)*1.2&&!_n.v&&(is(-Math.sign(t)),_n.x=n.clientX,_n.y=n.clientY,_n.done=_n.v=!0)},{passive:!0});var xx=n=>{_n&&_n.id===n.pointerId&&(!_n.done&&n.type==="pointerup"&&!l.tut&&Math.abs(n.clientX-_n.x)<12&&Math.abs(n.clientY-_n.y)<12&&Ai(n.clientX<innerWidth/2?-1:1),_n=null)};Tf.addEventListener("pointerup",xx,{passive:!0});Tf.addEventListener("pointercancel",xx,{passive:!0});Le("bP").addEventListener("click",()=>{en("tap"),Er()});var wr=(n,e)=>Le(n).addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),yr(),e()});wr("kC",()=>{wc()||(en("no"),l.cornets<3&&fi(B.items.frite[1]))});wr("kB",()=>{Po()||(en("no"),l.cans<1&&fi(B.ui.canEmpty))});wr("kG",()=>{Ac()||en("no")});wr("kR",()=>{Lo()||en("no")});wr("bL",()=>Ai(-1));wr("bR",()=>Ai(1));wr("bU",()=>is(1));wr("bD",()=>is(-1));document.addEventListener("keydown",n=>{let e=n.key;if(An)e==="Escape"&&(n.preventDefault(),window.brBack());else{n.repeat||No();let t={ArrowLeft:()=>Ai(-1),ArrowRight:()=>Ai(1),ArrowUp:()=>is(1),ArrowDown:()=>is(-1),q:()=>Ai(-1),a:()=>Ai(-1),d:()=>Ai(1),z:()=>is(1),w:()=>is(1),s:()=>is(-1)," ":wc,Enter:Lo,f:Lo,g:Ac,b:Po,c:Po,Escape:Er,p:Er}[e];t&&!n.repeat&&(n.preventDefault(),yr(),t())}});document.addEventListener("visibilitychange",()=>{document.hidden&&Er()});document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("gesturestart",n=>n.preventDefault());var K1={bxl:{to:["RING OUEST","RING WEST"],mid0:["ZAVENTEM"],mid1:["UCCLE","UKKEL"]},mons:{to:["MONS","BERGEN"],mid0:["HALLE","HAL"],mid1:["SOIGNIES"]},val:{to:["VALENCIENNES"],mid0:["SAINT-GHISLAIN"],mid1:["QUI\xC9VRAIN"]},liege:{to:["AACHEN","AIX-LA-CHAPELLE"],mid0:["HERSTAL"],mid1:["WELKENRAEDT"]},ard:{to:["ARLON"],mid0:["MARCHE-EN-FAMENNE"],mid1:["NEUFCH\xC2TEAU"]},anv:{to:["BREDA"],mid0:["BRECHT"],mid1:["MEER"]}},dE={fr:"FRANCE",de:"DEUTSCHLAND",lux:"LUXEMBOURG",nl:"NEDERLAND"};function pE(n){let e=l.lv;if(n.kind==="vms"){let i=n.bonus?B.vms[n.bonus]:[...B.vms.all,...B.vms[e.id]||[],...B.vms[e.id]||[]];return{kind:"vms",lines:wt(i)}}if(n.bonusEnd)return{kind:"blue",green:1,route:vs[l.bonus.kind].route,lines:[{fr:"ARRIV\xC9E",de:"ZIEL",lux:"ARRIV\xC9E",nl:"FINISH"}[l.bonus.kind]]};if(n.final&&n.country)return{kind:"border",lines:[dE[n.country]]};let t=K1[e.id]||K1.bxl;return{kind:"blue",route:e.route,ring:e.ring?1:0,lines:t[n.city]||t.to,km:n.final?0:n.km}}var xm=0,Q1=0;function Im(n){requestAnimationFrame(Im);let e=Math.min(.05,Math.max(.001,(n-xm)/1e3));xm=n,bx(e)}function bx(n){let e=l.mode;if(e==="play"||e==="dying"||e==="title"||e==="pause"||e==="finale")Xf(n);else if(l.t+=n,l.fin)l.fin.t+=n;else if(e==="leveldone"||e==="bonusdone"){l.pos+=l.speed*.8*n;for(let t of l.opp)t.s+=t.spd*n}if(Sr&&performance.now()>Sr[1]){let t=Sr[0];Sr=null,t==="leveldone"?lx():t==="bonusdone"?cx():ux()}if(An||(Cm(),px(n)),An==="pause"&&(Q1+=n)>4.6){Q1=0;let t=Le("bubble");t&&(t.textContent=wt(B.guy),t.classList.remove("in"),t.offsetWidth,t.classList.add("in"))}G1(l,n,Re().car,l.sky==="pluie"),_m||Zp(n)}function Pm(){tm();let n=(navigator.language||"fr").slice(0,2).toLowerCase();Mf(Re().lang||(ho[n]?n:"fr")),Gp(pE),Ye.calm=Re().calm,tc(Re().music,Re().sound),rc(),rf(Re().quality),Mn=Sm().tour,co(),addEventListener("resize",io),document.addEventListener("pointerdown",yr,{once:!1,passive:!0}),xm=performance.now(),requestAnimationFrame(Im),document.body.classList.add("ready"),setTimeout(fx,600)}var mE=n=>{Cm(),px(n)},gE=Er,xE={A:_f,goStage:ic,goEndless:dm,goBonus:pm,show:ai,levelDone:lx,over:ux,bonusDone:cx,get last(){return ri},set last(n){ri=n},get screen(){return An},set tour(n){Mn=n}};zf();var bE=document.fonts?Promise.race([document.fonts.load("800 40px Overpass"),new Promise(n=>setTimeout(n,2500))]).catch(()=>{}):Promise.resolve();bE.then(()=>{try{qp(document.getElementById("c"))}catch(n){throw document.getElementById("boot").innerHTML='<p style="padding:30px;text-align:center">Belgian Roads<br><br>WebGL : '+({nl:"je toestel kan de 3D niet tonen.",en:"your device cannot display 3D."}[(navigator.language||"").slice(0,2)]||"ton appareil ne peut pas afficher la 3D.")+"</p>",n}location.hash.includes("dev")&&(window.__br={G:qf,S:l,R:af,UI:Lm,store:uf,audioState:H1}),location.hash.includes("stop")||Pm()});try{"serviceWorker"in navigator&&location.protocol==="https:"&&location.hostname.endsWith("github.io")&&!window.BRNative&&navigator.serviceWorker.register("sw.js").catch(()=>{})}catch{}})();
