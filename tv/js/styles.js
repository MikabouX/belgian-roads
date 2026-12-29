// L'habillage de la télé (1920 × 1080) : mêmes couleurs que le téléphone, en plus grand, lisible du canapé. Dialecte réduit : voir CONV dans mise.js.
export default `
body{size:32;weight:600;color:#ffffff}
.ic{width:42;height:42}
h2,h3{weight:900;line-height:1.08}
b,strong,h4{weight:800}
small{weight:600}
em{weight:800}
p{line-height:1.25}
.plate{background:#0d8a4c;border:4 #ffffff;radius:9;padding:4 14;weight:900;size:30;line-height:1.1}
.plate.ring{background:#ffffff;color:#12161f;border:4 #12161f}
.btn{display:flex;dir:row;align:center;justify:center;gap:16;min-height:88;padding:10 26;radius:20;weight:800;size:33;line-height:1.1;background:#0b53b0;border:4 #ffffff;base:7 #062f66;text-align:center}
.btn img{width:46}
.btn.yellow,.btn.go{background:#ffcf2e;color:#12161f;border:4 #12161f;base:7 #d79d00}
.btn.green{background:#0d8a4c;base:7 #075430}
.btn.red{background:#e23b2e;base:7 #8f1c13}
.btn.dis{background:#475061;border:4 #ffffff55;color:#d6dce8;base:0 #000000}
.btn.ghost{background:none;border:0;base:0 #000000;color:#dbe4f4;min-height:72}
.btn.ghost.red{color:#ff9d93}
.btn.ghost:vise{background:#22304a}
.round{width:84;height:84;radius:42;background:#0b53b0;border:4 #ffffff;display:flex;align:center;justify:center}
.stars{display:flex;dir:row;gap:6;color:#ffffff45}
.stars .on,.cubs .on{color:#ffcf2e}
.cubs{display:flex;dir:row;align:center;gap:12;weight:800;size:36}
.cubs img{width:50}
.two{display:grid;cols:2;gap:18}
.two .btn{size:30;padding:10 14}
.sub{size:27;color:#b9c3d4;text-align:center}
.grow{flex:1}

#screen{couche:5;marge:0;left:0;right:0;top:0;bottom:0;display:flex;padding:54 90 60 90}
#screen.opaque{background:haut-bas #1c2739 #111724}
.bar{display:flex;dir:row;align:center;gap:26;margin:0 0 26 0}
.bar h2{flex:1;size:52}
.tabs{display:flex;dir:row;gap:8;background:#0b1019;radius:24;padding:8;margin:0 0 30 0;self:center;width:1240}
.tabs button{flex:1;display:flex;dir:row;align:center;justify:center;gap:12;height:74;radius:18;weight:800;size:32;color:#b9c3d4;text-align:center}
.tabs button.on{background:#0b53b0;color:#ffffff;border:4 #ffffff}
.tabs small{weight:700;size:27}

/* accueil */
.logo{position:absolute;left:100;top:84;width:560}
.sign{background:#0b53b0;border:8 #ffffff;radius:36;padding:32 42 26 42}
.sign .plate{size:42;border:6 #ffffff;radius:12;margin:0 0 12 0}
h1{size:122;weight:900;line-height:.86}
.sign strong{size:142;weight:900;line-height:.86;display:block}
.logo p{size:34;weight:700;margin:26 0 0 0}
.posts{position:absolute;left:0;top:0;width:560;height:1;dessin:poteaux}
.scr-title{justify:end}
.menu{display:flex;gap:22;width:760;self:end}
.btn.go{dir:column;gap:4;min-height:150;size:58;weight:900;radius:28}
.btn.go small{size:29;weight:700}
.row3{display:grid;cols:3;gap:18}
.row3 .btn{dir:column;gap:8;size:29;min-height:126;padding:14 8}
.foot{display:flex;dir:row;justify:center;align:center;gap:40;size:32;background:#0d1320d0;radius:20;padding:18 24;weight:700}
.foot .pts{display:flex;dir:row;align:center;gap:12;height:62;margin:-10 0;padding:0 22;radius:16;weight:800;size:34;background:#0b53b0;color:#ffffff}
.foot .pts .ic{color:#ffcf2e}
.haut{display:flex;dir:row;align:center;justify:between;gap:20}
.ket{display:flex;dir:row;align:center;gap:10;background:#0d1320a0;radius:14;padding:10 18;size:23;weight:700;color:#d5deee}
.ket .ic{width:24;height:24}
.langs{self:end;display:flex;dir:row;background:#0d1320d0;radius:18;padding:6}
.langs button{width:84;height:64;radius:13;weight:800;size:29;color:#d5deee;display:flex;dir:row;align:center;justify:center}
.langs button.on{background:#ffffff;color:#12161f}

/* étapes */
.voyage{display:flex;dir:row;gap:44;align:start}
.carte{position:relative;width:800;height:678}
.carte canvas{width:800;height:678}
.etapes{flex:1}
.pt{position:absolute;width:64;height:64;margin:-32 0 0 -32;radius:32;background:#0b53b0;color:#fff;border:5 #ffffff;size:34;weight:900;text-align:center;display:flex;align:center;justify:center}
.pt.fait{background:#e2342b}
.pt.off{background:#5b6578}
.pt.ici{background:#ffcf2e;color:#1d2027}
.pt img{width:44;height:44}
.route{display:grid;cols:2;gap:30;margin:0 0 34 0}
.stage{position:relative}
.scr-map .sub{margin:0 0 22 0}
.stage .dot{display:none}
.pan{display:block;position:relative;radius:26;padding:26 28 24 28;min-height:228;image:var(--sky);voile:#0b1424f0 #0b142450;border:3 #ffffff60}
.stage.cur .pan{border:7 #ffcf2e}
.stage .top{display:flex;dir:row;align:center;gap:16;size:34;line-height:1.08}
.stage .top b{flex:1}
.stage small{display:block;color:#dfe7f5;size:28;margin:14 0 0 0}
.stage .stars{position:absolute;right:24;bottom:22}
.stage .stars .ic{width:46;height:46}
.stage .lk{position:absolute;right:24;bottom:22}
.stage.off .pan{ton:1;opacity:.6}
.stage.end{width:896}
.stage.end .pan{min-height:120}
.rec{position:absolute;right:28;top:28;size:30;weight:800;color:#ffcf2e}

/* fiches */
#sheet{couche:8;marge:0;left:0;right:0;top:0;bottom:0;display:flex;align:center;justify:center;dessin:fiche;anim:fond .15}
.card{width:960;background:#161c29;radius:36;padding:36;border:3 #ffffff40;display:flex;gap:22}
.card h3{size:46}
.haut .card{width:1240;gap:18}
.alerte{color:#ffcf2e}
.formule b{color:#ffcf2e;weight:900}
.saisie{background:#0b1019;border:3 #ffffff70;radius:18;padding:14 26;size:40;weight:800;min-height:80;color:#ffffff}
.card .saisie{color:#ffffff}
.card #manque{color:#ffcf2e;min-height:40;size:29}
.clavier{display:grid;cols:8;gap:10}
.clavier button{background:#2c3648;radius:16;min-height:72;display:flex;dir:row;align:center;justify:center;size:33;weight:800;text-align:center}
.clavier .espace,.clavier .retour{size:26}
.clavier .baguette{background:#0b53b0;border:3 #ffcf2e;size:38}
.btn.eteint{background:#39414f;border:4 #ffffff40;color:#ffffff90;base:0 #000000}
.card p{color:#dbe3f1}
.hero{height:210;margin:-36 -36 0 -36;radius:36;display:flex;align:center;justify:center}
.mini{display:flex;dir:row;align:center;gap:24;background:#0b53b0;radius:20;padding:18 32;border:6 #ffffff;size:42;self:center}
.mini.green{background:#0d7a4a;size:34;padding:14 26}
.mini b{weight:900}
.mini em{weight:800}
.objs{display:flex;gap:14}
.objs li{display:flex;dir:row;align:center;gap:18}
.objs li .ic{color:#ffffff45}
.objs li.on .ic{color:#ffcf2e}
.objs em{color:#b9c3d4;weight:800}
.objs.small{size:30;gap:10}
.news{display:flex;dir:row;align:center;gap:18;size:29;background:#ffffff14;radius:18;padding:16 22}
.news span{flex:1}
.news img{width:58}
.fig{height:430;display:flex;align:center;justify:center;background:#2b5596;radius:24}
.fig img{height:400}
.panel{width:800;self:end;background:#121926f0;radius:36;padding:34;display:flex;gap:20;border:3 #ffffff40;text-align:center}
.panel h2,.panel h3{size:50}
.panel p{color:#dbe3f1}
.panel .objs{text-align:left}
.panel .objs li span{flex:1}
.kick{size:28;weight:700;color:#b9c3d4}
.big{display:flex;dir:row;justify:center;gap:20}
.big i{color:#ffffff30}
.big .ic{width:104;height:104}
.big i.old{color:#ffcf2e70}
.big i.on{color:#ffcf2e}
.sums{display:grid;cols:2;gap:18}
.sums div{background:#ffffff18;radius:20;padding:14;display:block}
.sums small{display:block;color:#b9c3d4;size:27}
.sums b{size:46;weight:900}
.sums img{width:46;margin:0 0 0 12}
.haul{display:flex;dir:row;align:center;justify:center;gap:18;size:50;weight:900}
.haul b{weight:900}
.haul img{width:92}
.haul .fois{color:#ffcf2e}
.gift{display:flex;dir:row;align:center;gap:20;text-align:left;background:#ffcf2e26;border:4 #ffcf2e90;radius:20;padding:14 22;size:28}
.gift span{flex:1;display:block}
.gift img{height:92}
.gift small{display:block;color:#ffcf2e;weight:800}
.gift b{size:34;display:block}
.gift.cache{margin:0 0 24 0}
.gift.det{image:var(--sky);voile:#0d1320f0 #0d132070}
.bubble{position:absolute;left:300;top:110;background:#ffffff;color:#12161f;weight:800;size:36;radius:30;padding:22 34;max-width:760;text-align:center}
.aide{display:flex;gap:12}
.scr-train .btn{width:760;self:end}
.scr-train .bubble{left:110;max-width:540}

/* garage */
.scr-garage .bar{background:#0d1320d0;radius:54;padding:12 34 12 12;margin:0}
.arrow{position:absolute;top:520;width:104;height:104;radius:52}
.arrow .ic{width:58;height:58}
.arrow.l{left:90}
.arrow.r{left:890}
.dots{display:flex;dir:row;justify:center;gap:14}
.dots i{width:18;height:18;radius:9;background:#ffffff45;display:block}
.dots i.on{background:#ffcf2e}
.panel .perk{display:flex;dir:row;align:center;justify:center;gap:14;weight:800;color:#8fe3b1}
.paints{display:flex;dir:row;justify:center;gap:12}
.paints button{width:74;height:74;radius:37;background:var(--c)}
.paints button.on{border:8 #ffffff}
.cans{display:flex;dir:row;align:center;gap:16;background:#0d132090;radius:24;padding:14 18;text-align:left}
.cans img{width:62}
.cans p{flex:1;size:29}
.cans p b,.cans p small{display:block}
.cans p small{size:25;color:#b9c3d4}
.cans button{width:130;radius:20;background:#ffcf2e;color:#14181f;padding:10;text-align:center;display:flex}
.cans button b{size:32;weight:900}
.cans button span{size:26;weight:800}
.cans button img{width:32}
.cans button.dis{background:#5b6578;color:#ffffff}

/* album */
.folk{display:grid;cols:4;gap:30}
.folk button{background:#2b5596;border:3 #ffffff50;radius:26;padding:24 14;display:flex;align:center;gap:16;min-height:360;size:30;text-align:center}
.folk img{height:250}
.folk .off{background:#232c3d;color:#8f9bb1}
.folk .off img{ton:2}
.words{display:grid;cols:3;gap:24}
.words article{background:#ffffff14;radius:22;padding:22 26}
.words h4{size:36;weight:900}
.words p{color:#dbe3f1;size:28;margin:6 0 0 0}
.words .ex{color:#ffcf2e;weight:700}
.words .off{background:none;border:3 #ffffff26;color:#8390a8}
.words .off p{color:#8390a8}

/* réglages */
.list{display:flex;gap:16;width:1360;self:center}
.line{display:flex;dir:row;align:center;gap:26;background:#ffffff14;radius:22;padding:10 24;min-height:90}
.line span{flex:1;weight:800}
.line small{display:block;weight:600;color:#b9c3d4;size:26}
.line img{width:58}
.seg{display:flex;dir:row;gap:6;background:#0b1019;radius:18;padding:6}
.seg button{min-width:110;height:66;padding:0 22;radius:13;weight:700;size:29;color:#cfd8e8;display:flex;dir:row;align:center;justify:center}
.seg .on{background:#ffffff;color:#12161f}
input{width:560;height:66;dessin:curseur;radius:20}
.col{display:grid;cols:2;gap:18;margin:10 0 0 0}
.text{size:31}
.text p{color:#dbe3f1;weight:600;line-height:1.4}
.list h3{size:38;margin:14 0 0 0}
.items{display:grid;cols:2;gap:16}
.items li{display:flex;dir:row;align:center;gap:22;background:#ffffff14;radius:22;padding:14 22;size:28;color:#dbe3f1}
.items li span{flex:1}
.items img{width:78;height:78}
.items .bau{width:78;height:78;dessin:bande;display:block}
.items b{display:block;size:33;color:#ffffff}
.swipes{display:none}
.manette{display:grid;cols:4;gap:16}
.manette div{background:#ffffff14;radius:22;padding:18 8;display:flex;align:center;gap:10;text-align:center;size:27}

/* ---- en route ---- */
#hud{ombre:#000000b0}
.h-top,.h-sub,.h-bot{display:block}
#bP,#btns{display:none}
#lives{couche:1;left:90;top:52;display:flex;dir:row;gap:8;color:#00000090}
#lives .ic{width:58;height:58}
#lives.lots{gap:5}
#lives.lots .ic{width:44;height:44}
#lives .on{color:#ffffff}
#lives.hit{anim:secoue .5}
#hud.bonus #lives{display:none}
#prog{couche:1;left:610;top:66;width:700;height:20;dessin:trajet}
#prog i,#ticks{display:none}
#dest{position:absolute;right:0;top:40;size:29}
.sc{couche:1;left:90;top:130;display:flex;dir:row;align:center;gap:22}
#score{size:66;weight:900;line-height:1;min-width:120}
#multB{width:88;height:88;dessin:anneau;display:flex;align:center;justify:center}
#multB.bump{anim:saute .4}
#mult{size:34;weight:900}
#mult.hot{color:#ffcf2e}
#chrono{display:flex;dir:row;align:center;gap:10;padding:10 22;radius:34;background:#0d1320c0;color:#ffcf2e;size:38;weight:900}
#chrono .ic,#chrono svg{width:36;height:36}
#chrono.tard{color:#ff8a70}
.h-sub .cubs{couche:1;left:90;top:240;background:#0d1320b0;radius:38;padding:10 26 10 14}
#mirror{couche:2;left:720;top:128;width:480;height:156;radius:30;border:8 #14181f}
#boss{couche:1;left:560;right:560;top:136;text-align:center;size:34;weight:900}
#boss div{height:26;dessin:jauge;margin:10 0 0 0}
#boss div i{display:none}
#bossH{display:block;size:29;margin:16 0 0 0;opacity:0}
#bossH.on{opacity:1}
/* rien sur la route : info trafic à gauche, consignes et objectifs à droite, messages courts dans le ciel */
#radio{couche:3;left:90;width:440;top:344;display:flex;dir:row;gap:20;background:#0d1320e8;radius:26;padding:18 22;size:28;ombre:none;opacity:0;transition:.3}
#radio.on{opacity:1}
#radio p{flex:1}
#radio b{display:block;color:#ffcf2e;size:27}
#intro{couche:3;right:90;top:190;max-width:680;display:flex;align:end;gap:16;opacity:0;text-align:left}
#intro.on{opacity:1;anim:entree 3.4}
#intro ul{background:#0d1320e0;radius:24;padding:20 30;size:31;display:flex;gap:10}
#intro li{display:flex;dir:row;gap:16;align:center}
#intro li .ic{color:#ffcf2e;width:34;height:34}
#intro p{background:#0d1320e0;radius:24;padding:18 26;size:29}
#msgs{display:block}
.m{couche:4;top:112;display:block;max-width:1100;size:54;weight:900;line-height:1.05;text-align:center;ombre:#000000c0;anim:message 1.9}
.m.out{anim:sort .15}
.m.bad{color:#ffb1a8}
.m.good{color:#b4f5c9}
.m.gold{color:#ffe07a}
.m.warn{color:#ffd08a}
.m.ice{color:#c9efff}
#hud.retro .m{top:306}
#hud.chef .m{top:300}
.m.odin{size:76;color:#ffffff;ombre:#4a2400}
.p{couche:4;left:0;top:0;weight:900;size:48;ombre:#000000d0;anim:envol .85}
.p.bad{color:#ff9d93}
.p.good{color:#a5f3bf}
.p.gold{color:#ffdf70}
.p.near{color:#8fe0ff}
#tut{couche:3;right:90;top:190;width:440;display:flex;align:stretch;gap:14;opacity:0;transition:.3}
#tut.on{opacity:1}
#tut p{background:#0d1320ee;radius:26;padding:18 24;weight:800;size:31;text-align:left;line-height:1.2}
#tut img{width:96;self:center}
#tut .pas{color:#ffcf2e;margin:0 16 0 0}
#tut.eclair .pas{display:block;margin:0 0 6 0}
#tut p.ok{color:#b4f5c9}
#tut p.rate{color:#ffd08a}
#tut button{background:#0d1320d0;radius:18;padding:10 22;size:25;text-align:center;color:#dbe4f4}
.hand{width:100;height:100;self:center;dessin:geste;display:block}
#bau{couche:1;left:700;right:700;top:700;height:26;dessin:jauge;opacity:0;transition:.2}
#bau.on{opacity:1}
#bau i{display:none}
#gear{couche:1;left:90;bottom:60;display:block;background:#0d1320c8;radius:30;padding:20 34 16 100;min-width:290}
.chev{position:absolute;left:28;top:22;bottom:22;width:48;dessin:chevrons;display:block}
.chev i{display:none}
#speed{size:76;weight:900;line-height:.95}
#gear small{size:29;weight:700;margin:0 0 0 12}
#gname{display:block;size:31;color:#ffcf2e}
#gear.g3 #gname{color:#ff8a70}
#gear.fige .chev,#gear.fige #gname{display:none}
#gear.fige{padding:20 34;min-width:200}
#skills{couche:1;right:90;bottom:62;display:flex;dir:row;gap:44}
.skill{position:relative;width:128;height:128;radius:64;background:#0d1320c8;border:5 #ffffff60;display:flex;align:center;justify:center}
.skill img{width:84;height:84;opacity:.45;ton:1}
.skill.has img,.skill.ready img{opacity:1;ton:0}
.skill.ready{background:#ffcf2e;border:5 #ffffff}
.skill b{position:absolute;right:-14;top:-14;min-width:48;height:48;radius:24;background:#5b6578;size:29;weight:900;padding:6 12;line-height:1.2;ombre:none;text-align:center}
.skill.ready b{background:#e23b2e}
.skill u{position:absolute;left:-14;bottom:-12;width:52;height:52;size:30;weight:900;line-height:1.72;text-align:center;ombre:none;dessin:touche}
#kC i{position:absolute;left:0;top:0;width:128;height:128;display:none}
#kC{dessin:bouton}
#kA,#kZ{couche:2;bottom:250;right:96;width:150;height:150;radius:75;dessin:bouton;marge:60}
#kZ{right:330}
#kA img,#kZ img{width:98;height:98}
#kA i,#kZ i{display:none}
#kA em,#kZ em{position:absolute;left:-55;right:-55;top:-54;size:30;weight:800;text-align:center;ombre:#000000d0}
#kA.ready{anim:bat 1}
#kA.alerte,#kZ.alerte{anim:alerte 1;background:#e23b2e}
#pw{couche:1;right:90;top:52;display:flex;dir:row;gap:20}
#power,.perm{width:104;height:104;dessin:anneau;display:flex;align:center;justify:center}
#power img{width:66}
.perm{display:none}
.perm.on{display:flex}
.perm img{width:62}
#odin{couche:0;marge:0;left:0;top:0;width:1920;height:1080;dessin:odin;opacity:0;transition:.25}
#odin.on{opacity:1;anim:odin 1}
#toast{couche:9;bottom:60;background:#ffffff;color:#12161f;weight:800;size:34;radius:26;padding:22 36;max-width:1100;text-align:center;opacity:0;transition:.25}
#toast.on{opacity:1}
#fondu{couche:4.5;left:0;top:0;width:1920;height:1080;marge:0;background:#05070b;opacity:0;transition:.34}
#fondu.on{opacity:1}
/* sans-faute : étoiles brillantes ; niveau caché */
.stars.super{color:#fff4bf40}
.super .on,.objs.super .on .ic,.big.super i.on{color:#fff4bf}
.stars.super,.cubs.super{background:#ffb02e59;radius:26;padding:4 14}
.parfait{display:flex;dir:row;align:center;justify:center;gap:12;color:#fff4bf;size:30}
.parfait b{color:#ffcf2e;size:34}
.stage.secret .pan{background:#1c1640;image:none}
.stage.secret .stars{position:relative;right:0;bottom:0;margin:14 0 0 0;display:flex;dir:row;align:center;gap:10}
/* mode bébé */
#bb{display:block}
#bb .f{couche:6;bottom:64;width:330;height:250;radius:64;display:flex;align:center;justify:center}
#bb .a{display:none}
#bb .g{left:90;background:#ffd02ee6;color:#1c1c21}
#bb .d{right:90;background:#e23a2ee6;color:#ffffff}
#bb .f svg{width:190;height:190}
#bb .f.on{background:#ffffff;color:#0b53b0}
#bb .n{couche:6;left:90;top:60;display:flex;dir:row;align:center;gap:18;background:#0d1320b0;radius:60;padding:14 40 14 24;size:80;weight:900;line-height:1}
#bb .n img{width:92}
#bb .n.pop{anim:saute .4}
#bb .x{couche:6;right:90;top:60;max-width:420;background:#0d132090;radius:24;padding:16 26;size:27;weight:700;text-align:center}
#bb .x i{display:none}
#bb .t{couche:7;top:200;width:1500;display:flex;align:center;gap:14;background:#0d1320c8;radius:48;padding:34 50;size:98;weight:900;line-height:1.08;color:#ffd02e;text-align:center;ombre:#000000d0;anim:saute .6}
#bb .t img{height:150}
#vol{display:block}
#vol .p{display:none}
#vol .n{couche:6;right:90;top:60;display:flex;dir:row;align:center;gap:16;background:#0d1320b0;radius:44;padding:14 32 12 20;size:44;weight:900;line-height:1.1}
#vol .n i{display:block;width:44;height:44;radius:22;border:10 #ffcf2e}
#vol .n.pop{anim:saute .4}
#vol .c{couche:6;left:90;bottom:64;width:620;background:#101827e0;radius:28;padding:26 32;display:flex;gap:8;border:3 #ffffff30}
#vol .c b{size:38;weight:900;line-height:1.1;color:#ffcf2e}
#vol .c small{display:block;size:27;weight:700;color:#c9d6ea}
#vol .c p{size:30;weight:600;line-height:1.3}
#vol .m{couche:6;top:250;display:flex;dir:row;align:center;justify:center;gap:20;size:64;weight:900;color:#ffcf2e;max-width:1300;text-align:center;opacity:0;anim:none}
#vol .m svg{width:84;height:84;color:#ffcf2e}
#vol .m.in{opacity:1;anim:message 2.4}
#vol .h{couche:6;top:84;max-width:1200;size:40;weight:800;text-align:center;ombre:#000000d0;transition:.4}
#vol .h.non{opacity:0}
#vol .go{couche:6;right:90;bottom:64;background:#101827c0;border:4 #ffffff;radius:46;padding:22 36;size:36;weight:900;color:#ffffff;text-align:center}
#vol .go.gros{background:#ffcf2e;color:#1c1c21;size:46}
#vol .ch{couche:8;marge:0;left:0;right:0;top:0;bottom:0;background:#131a2a;display:flex;align:center;justify:center;gap:20;text-align:center}
#vol .ch h2{size:96;weight:900;color:#ffcf2e}
#vol .ch p{size:38;weight:700;color:#c9d6ea}
#vol .ch i{display:none}
#vol .st{display:none}
#vol .jauge{display:none}
#vol .pays{display:none}
#vol.libre .h{top:170}
#vol.place .c{width:640;padding:22 28}
#vol.place .h{top:850;right:90;size:32;text-align:right}
#vol.place .c p{size:27;line-height:1.24}
#vol .c .d{display:flex;dir:row;gap:14;margin:2 0 0 0;align:start}
#vol .c .d i{display:block;width:36;height:36;radius:18;background:#ffcf2e;color:#12151f;size:24;weight:900;line-height:1.5;text-align:center}
#vol .c .d span{display:block;grow:1}
#vol .c.court p{display:none}
#vol .fin{couche:7;marge:0;left:0;right:0;top:0;bottom:0;display:flex;align:end;justify:center;padding:60 90}
.trois{display:grid;cols:3;gap:18}
.trois .btn{size:28;padding:10 14}
.lieux{display:grid;cols:4;gap:24;margin:10 0 34 0}
.lieux .btn{size:30;padding:20 16;text-align:center;min-height:120}
.lieux small{display:block;size:25;weight:600}
.lieux .esc,.lieux .air{display:flex;dir:row;align:center;gap:18;text-align:left;padding:16 22;size:28}
.lieux .esc span,.lieux .air span{display:block;grow:1}
.lieux .esc i svg{width:50;height:50;color:#0b1a3a90}
.lieux .esc i.on svg{color:#ffcf2e}
.lieux .air svg{width:40;height:40}
.lieux .air.joue{background:#ffcf2e;color:#1c1c21}
#vol .fin .petites{display:flex;dir:row;justify:center;gap:5;margin:8 0 12 0}
#vol .fin .petites svg{width:36;height:36;color:#ffffff38}
#vol .fin .petites .on svg{color:#ffcf2e}
#vol .fin .tot{size:36;weight:900;text-align:center;margin:10 0 0 0}
#boot,#pad,#c{display:none}
#pops{display:block}
`;
