// Belgian Roads – les cinq lieux qui n'existent que sur la carte à survoler : la digue d'Ostende, les moulins de Campine, La Roche-en-Ardenne, le barrage de la Gileppe et le parc animalier de Cambron. Même format que villes.js ; repère en mètres du jeu, dessiné à la main.
import { VILLES, doux, loin, dedans } from './villes.js';
const PI = Math.PI, base = { cs:0, fond:'#8d8a80', toits:[], maison:'m_brux', maison2:'m_toit', eaux:[], places:[], parcs:[], pave:'#a39d90', gros:[] }, li = (...t) => { const r = []; for(let i = 0; i < t.length; i += 2) r.push([t[i], t[i + 1]]); return r; };

// Ostende : s suit la côte vers le nord-est, la mer est à gauche (x < -72)
export const PLAGE = -72;
VILLES.ostende = { ...base, larg:380, long:360, cap:.95, murs:['#f0ead9', '#e4d6bb', '#d8c4a4', '#f4f1e8', '#c98f70', '#dfe4e6'], bitume:'#5a5c62', fond:'#96918a',
  eaux:[ { l:44, p:li(-400,196, -120,190, -20,182, 60,168, 130,160) }, { l:62, p:li(110,160, 170,150, 225,120) } ],
  rues:[ [15, li(-34,-360, -34,158)], [6, li(4,-350, 4,150)], [6, li(48,-340, 52,130)], [6, li(100,-330, 104,110)], [7, li(160,-320, 160,80)], [5, li(-30,-290, 240,-280)], [5, li(-30,-220, 260,-212)], [6, li(-30,-150, 270,-140)], [5, li(-30,-80, 280,-74)], [6, li(-30,-10, 280,-4)], [5, li(-30,56, 270,60)], [5, li(-30,118, 90,116)], [6, li(220,-300, 226,60)], [6, li(60,226, 160,214, 260,180, 300,60)], [5, li(-20,232, 60,226)], [5, li(70,290, 80,226)] ],
  places:[ li(-26,14, 0,14, 0,50, -26,50) ], parcs:[ li(108,0, 154,0, 154,54, 108,54), li(166,-206, 214,-206, 214,-148, 166,-148) ], alignes:[],
  gros:[ ...[...Array(15)].map((_, i) => [i % 4 === 2 ? 'v_bureau2' : 'v_bureau', -13, -346 + i*25, -PI/2, .92 + (i*7 % 5)*.05, 11.5]), ['l_phare', 34, 252, 0, 1, 10], ['v_eglise', 134, -112, .2, 1.1, 15], ['v_eglise', 250, -40, 1, .9, 12], ['l_jetee', -150, 162, 0, 1], ['l_jetee', -150, 222, 0, 1], ['l_grue', 196, 196, .6, .8, 9], ['l_grue', 246, 172, .6, .8, 9] ] };

// la Campine : des moulins, des fermes, un étang et de la bruyère
VILLES.campine = { ...base, larg:260, long:260, cap:0, nu:1, proche:34, fond:'#9db35e', murs:['#b5694e', '#c98a6a', '#e9dcc2', '#a85a44'], maison:'m_ard', maison2:'m_toit', foret:9, bois:(x, s) => x < -110 && s > 20 || x > 130 && s < -60, pave:'#c9b98f',
  taches:[ [li(-200,-190, -90,-210, -40,-120, -110,-60, -210,-90), '#b48bb0'], [li(60,90, 190,70, 200,190, 90,210), '#d9cf93'], [li(-30,110, 50,100, 60,200, -40,210), '#c9d26a'], [li(110,-60, 200,-50, 190,40, 120,40), '#b48bb0'] ],
  eaux:[ { l:46, p:li(-120,-20, -92,-6, -74,18) } ], rues:[ [5, li(-240,-60, -120,-70, 0,-24, 110,20, 240,40)], [5, li(20,-240, 6,-120, 0,-24, 10,90, 60,230)], [4, li(0,-24, -40,60, -120,110, -230,120)] ], places:[ li(-14,-40, 16,-34, 18,-8, -12,-6) ],
  gros:[ ['v_eglise', 34, -46, .2, 1, 13], ['v_ferme', -46, -84, .3, 1, 15], ['v_ferme', 84, 60, -.4, 1, 15], ['v_ferme', -72, 74, 1.2, 1, 15], ['v_ferme', 120, -34, 2, 1, 15], ['v_ferme', 40, -150, .1, 1.1, 16], ['', -20, 26, 0, 1, 12] ], moulins:[ [-20, 26], [70, 128], [-134, -120], [160, 96], [-60, 170] ] };

// La Roche-en-Ardenne : l'Ourthe fait le tour d'un éperon, le château en ruine est dessus
{ const O = li(-400,-150, -250,-150, -150,-120, -100,-50, -92,30, -40,92, 40,96, 98,48, 108,-30, 160,-110, 260,-150, 400,-160);
VILLES.laroche = { ...base, larg:330, long:330, cap:0, nu:1, proche:30, fond:'#7f9a5e', murs:['#b9b6ad', '#a6a39b', '#cfc8b8', '#e6dcc8', '#8f8c86'], maison:'m_ard', maison2:'m_ardt', foret:8.5, sauvage:16, bois:(x, s) => Math.abs(loin(O, x, s)) > 58,
  relief:(x, s) => { const q = Math.abs(loin(O, x, s)), dans = s < 60 && Math.abs(x) < 130 && loin(O, x, s) < 0; return dans ? 36*doux((q - 13)/40)*Math.max(Math.exp(-(((x - 4)/46)**2)), doux((-s - 60)/80)) : 52*doux((q - 36)/120) + 5*Math.sin(x*.023)*Math.cos(s*.019)*doux((q - 90)/60); },
  eaux:[ { l:20, p:O } ], rues:[ [6, li(-250,-126, -160,-98, -124,-40, -116,40, -52,116, 44,120, 122,60, 132,-22, 180,-88, 280,-122)], [5, li(-76,-60, -68,20, -30,68, 36,72, 74,34, 82,-40, 60,-110)], [5, li(44,120, 60,200, 40,300)], [5, li(-116,40, -190,90, -300,110)], [4, li(122,60, 190,90, 290,80)], [5, li(-40,92, -52,116, -70,170)] ],
  places:[ li(-14,102, 22,104, 22,116, -14,114) ], gros:[ ['l_ruine', 2, -4, 0, 1, [-34, -26, 34, 24]], ['v_eglise', 76, 92, -.6, .9, 11], ['v_pontville', -47, 95, 0, .8], ['v_pontville', 103, 10, 1.1, .8] ], ponts2:1 }; }

// la Gileppe : le lac au sud, retenu par le mur, et le grand lion au milieu
const AXE = li(0,360, 10,200, 0,60, 0,0, -10,-90, 50,-190, 20,-290, 70,-420);
VILLES.gileppe = { ...base, larg:360, long:360, cap:0, nu:1, proche:26, fond:'#6f9450', murs:['#b9b6ad', '#cfc8b8', '#e6dcc8'], maison:'m_ard', maison2:'m_ardt', foret:8.5, sauvage:1.5, bois:(x, s) => Math.abs(loin(AXE, x, s)) > (s < 0 ? 96 : 34),
  relief:(x, s) => { const q = Math.abs(loin(AXE, x, s)); return s < 4 ? 22 + 42*doux((q - 74)/70) : 58*doux((q - 24 - 46*doux(1 - s/120))/(70 + 30*doux(s/200))); }, eaux:[ { l:9, p:li(0,30, 6,120, 10,200, 0,370) } ], rues:[ [5, li(-300,60, -190,30, -118,2)], [5, li(118,2, 200,20, 320,-20)] ],
  gros:[ ['l_barrage', 0, 0, 0, 1, [-118, -14, 118, 16]], ['l_tour', 150, 34, 0, 1, 9] ] };

// Cambron : l'abbaye et son parc animalier, derrière un long mur. La porte au sud, la tour au milieu, l'escalier vers les étangs, et tout autour les jardins du bout du monde
{ const troupeau = (n, k, ...t) => { const r = []; for(let i = 0; i < t.length; i += 3) r.push([n, t[i], t[i + 1], t[i + 2], k, 2]); return r; };
VILLES.cambron = { ...base, larg:290, long:290, cap:0, nu:1, proche:26, fond:'#86ad58', bitume:'#d8c8a4', murs:['#e9dcc2', '#c98a6a', '#e6dabd', '#b5694e'], maison:'m_ard', maison2:'m_toit', bati:(x, s) => s < -238 && Math.abs(x + 30) < 170,
  taches:[ [li(44,-196, 128,-186, 192,-128, 196,-72, 132,-58, 66,-92), '#d9bd78'], [li(66,-150, 120,-160, 150,-110, 100,-96), '#cfae66'], [li(-196,-40, -150,-52, -132,-6, -160,28, -200,14), '#dfe9ea'], [li(148,28, 200,20, 198,82, 156,90), '#c9a874'], [li(-26,-16, 26,-16, 26,40, -26,40), '#cfc4a8'] ],
  eaux:[ { l:60, p:li(100,-26, 116,8, 108,48) }, { l:44, p:li(-48,122, 4,136, 62,126) }, { l:26, p:li(-168,-86, -140,-78) }, { l:7, p:li(56,-226, 54,-120, 50,-20, 52,60, 40,112) }, { l:7, p:li(-10,150, -6,214) } ],
  rues:[ [7, li(-40,-222, -34,-120, -8,-40, 0,-16)], [5, li(-34,-120, -120,-110, -186,-120)], [5, li(-120,-110, -124,-30, -110,40, -104,96)], [5, li(26,14, 62,12)], [5, li(-34,-120, 30,-108, 60,-60, 62,12, 70,76, 110,92)], [5, li(-26,30, -60,70, -104,96, -60,164, 30,176, 96,150, 118,120)], [5, li(0,40, 6,100)], [4, li(110,92, 150,60, 206,40)], [4, li(-110,40, -160,60, -190,70)], [6, li(-240,-250, -40,-232, 230,-262)], [6, li(-40,-232, -60,-290)] ],
  places:[ li(-22,-12, 22,-12, 22,34, -22,34) ], parcs:[ li(-190,96, -150,84, -146,150, -176,160), li(-90,-90, -56,-96, -60,-20, -92,-10), li(140,140, 190,96, 176,160), li(-20,184, 60,196, 100,176, 90,204, 0,208), li(-110,-200, -60,-206, -70,-150, -120,-150), li(8,-200, 40,-200, 36,-130, 0,-140), li(150,-40, 200,-50, 196,8, 156,14) ],
  alignes:[ [-40,-214, -34,-124], [-30,-112, -8,-44], [-52,64, -98,94], [6,48, 8,96] ],
  gros:[ ['p_tour', 0, 12, 0, 1, 12], ['p_enceinte', 0, 0, 0, 1], ['p_porte', -41, -224, 0, 1, 9], ['p_escalier', 52, 12, PI/2, 1, 14], ['p_chateau', -72, 32, .5, 1, 18], ['p_pagode', -112, 132, .3, 1.15, 13], ['p_pavillon', -140, 112, .6, 1, 11], ['p_pavillon', -72, 176, -.3, .9, 10], ['p_pontrond', -52, 122, PI/2, 1.3, 5], ['p_temple', 132, 118, -.5, 1.1, 22], ['p_pilotis', 104, 2, .2, 1.1, 5], ['p_voliere', -168, 58, 0, 1, 25], ['p_serre', -100, -150, .15, 1, 20], ['p_banquise', -166, -14, 0, 1, 19],
    ...troupeau('p_girafe', 1.7, 92,-120,.4, 104,-128,1.9, 120,-112,-.8, 84,-142,2.6), ...troupeau('p_zebre', 1.7, 130,-140,.2, 137,-134,.5, 128,-128,-.4, 142,-146,1.1, 110,-168,2.2), ...troupeau('p_elephant', 1.5, 172,42,-.6, 184,56,1.2, 166,64,2.4, 158,-92,.3, 172,-104,-1.1), ...troupeau('p_panda', 1.8, -94,112,.4, -126,142,2), ...troupeau('p_flamant', 1.7, 66,-34,.3, 69,-30,1, 65,-26,2, 71,-38,-.6, 68,-42,.8, 72,-26,1.7, 63,-38,2.6), ...troupeau('p_manchot', 2, -160,-10,.4, -156,-13,1.2, -163,-17,2, -170,-6,-.4, -152,-8,.9) ] }; }
