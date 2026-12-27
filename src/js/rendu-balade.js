// Belgian Roads – l'image de « Baby on board » : la rue, le bébé, ses deux scènes et leur caméra.
import * as THREE from 'three';
import { S, clamp, rand } from './game.js';
import { ZP, LANE_X } from './data.js';
import { T } from './balade.js';
import { put, vivant, shadowBlob, time, glow, lisse, lights, view } from './render.js';
const PRES = -48, _c = new THREE.Color(), PI = Math.PI, ENDUIT = ['#e9ddc6', '#c9795a', '#f0e6d2', '#a9c3c9', '#d8b98a', '#b8583f', '#dfe6ec', '#e8cdb0'], VIF = ['#d9423f', '#2f74c4', '#ffd02e', '#3f9a5d', '#f07ab2', '#8d5bd6'];

export function decorVille(o, z){
  const c = o.c || 0, a = o.seed || 0;
  switch(o.kind){
    case 'facadeV': put(z > PRES ? 'facadeV' + 'abc'[Math.floor(a*3.7 + c) % 3] : 'facadeV', o.x, 0, z, 1, o.x > 0 ? 0 : PI, ENDUIT[c % 8], 0, 0, o.h, 1); return true;
    case 'arbreville': put('arbreville', o.x, 0, z, o.sc, a); return true;
    case 'flaneur': { const k = Math.floor(a*3 + c) % 8, s = k === 6 ? .74 : 1.06, u = (time*.95 + a*7) % 14, va = c % 3 > 0, zz = va ? z - (u < 7 ? u : 14 - u) : z;      // deux sur trois se promènent le long des vitrines, les autres les regardent
      vivant('pieton' + k, va ? [-(time*6.2 + a), .85, 0, 0] : [-(time*2 + a), 0, k === 6 ? 1 : 0, Math.sin(time*.6 + a)*.5], o.x, va ? Math.abs(Math.sin(time*6.2 + a))*.03 : 0, zz, s, va ? (u < 7 ? 0 : PI) : o.x > 0 ? -PI/2 : PI/2, VIF[Math.floor(a) % 6]); shadowBlob(o.x, zz, .9, .9); return true; }
  }
  return false;
}
export function objetVille(o, z){
  switch(o.type){
    case 'feu': {                                                        // s = la ligne d'arrêt ; le passage est juste après
      put('passage', 0, 0, z - 3.4, 1); for(const s of [-1, 1]){ put('feu', s*3.85, 0, z - 2.6, 1); const v = o.vert, y = v ? 3.24 : 4.0; glow.put(s*3.85, y, z - 2.3, 1.5, 0, v ? _c.setRGB(.1, 1.2, .35) : _c.setRGB(1.5, .12, .08)); } return true; }
    case 'poubelle': put('poubelle', o.x, 0, z, 1.1); shadowBlob(o.x, z - .4, 1.1, 1.1); return true;
    case 'etal': put('etal', o.x, 0, z, 1); shadowBlob(o.x, z - .7, 2.4, 1.8); return true;
    case 'terrasseV': put('terrasse', o.x, 0, z - 1.8, .62, 0, VIF[Math.floor((o.seed || 0)*3) % 6]); shadowBlob(o.x, z - 1.8, 2.2, 3.6); return true;
    case 'truck': if(!o.livre) return false; put('truck', o.x, 0, z, .86, 0, o.color); shadowBlob(o.x, z - 4.6, 2.4, 9.6); if(Math.floor(time*2.4) % 2) for(const s of [-1, 1]) glow.put(o.x + s*.86, .8, z + .15, 1.6, 0, _c.setRGB(1.2, .6, .08)); return true;
  }
  return false;
}

// ---------- le bébé ----------  o : { pas (balancement des jambes), g et d (bras gauche et droit : 0 = le long du corps, π = en l'air), assis, rz, s }
function bebe(x, y, z, ry, o = {}){
  const s = o.s || 1.12, C = Math.cos(ry), Q = Math.sin(ry), L = (lx, ly, lz) => [x + (lx*C + lz*Q)*s, y + ly*s, z + (-lx*Q + lz*C)*s], pas = o.pas || 0;
  put('bebecorps', x, y, z, s, ry, null, o.rx || 0, o.rz || 0);
  if(!o.assis) for(const q of [-1, 1]) put('bebejambe', ...L(q*.12, .47, 0), s, ry, null, q*pas);
  for(const [q, a] of [[-1, o.g || 0], [1, o.d || 0]]) put('bebebras', ...L(q*.23, .83, 0), s, ry, null, a, q*.18);
  const a = o.d || 0; put('hochet', ...L(.29, .83 - .36*Math.cos(a), -.36*Math.sin(a) - .02), s*.42, ry, null, a - PI, .1);
}
// pendant la conduite : assis au volant, il secoue son hochet
export function passager(x, y, yaw, roll){
  const a = S.scene, dehors = a && (a.k === 'debut' ? a.t < T.assis : a.t > T.sort); if(dehors) return; const joie = Math.max(0, S.player.hop), lz = -1.3*1.06;
  bebe(x + Math.sin(yaw)*lz, y + .2 + joie*.12, -ZP + Math.cos(yaw)*lz, yaw, { assis:true, g:1.35, d:2.65 + Math.sin(time*(a ? 7 : 11))*.4, rz:roll*1.5 + Math.sin(time*3)*.05, s:1.1 });
}
export function scene(){
  const a = S.scene, t = a.t, X = LANE_X[2], Z0 = -ZP - 1.3, pas = Math.sin(t*10.5)*.62, dandine = Math.sin(t*10.5)*.11, pose = (x, y, z, ry, o) => { bebe(x, y, z, ry, o); shadowBlob(x, z, .8, .8); };
  if(a.k === 'debut'){
    if(t < T.grimpe){ const u = clamp(t/(T.grimpe - .25), 0, 1), x = 5.7 + (X + 1.45 - 5.7)*u, z = Z0 - 3.6*(1 - u), ry = u < 1 ? PI/2 + .72 : PI/2; pose(x, Math.abs(Math.sin(t*10.5))*.05, z, ry, u < 1 ? { pas, rz:dandine, g:.5 - pas*.6, d:1.9 + Math.sin(t*9)*.3 } : { d:2.4, g:2.2 }); }
    else if(t < T.assis){ const u = (t - T.grimpe)/(T.assis - T.grimpe); pose(X + 1.45*(1 - u), .3*u + Math.sin(u*PI)*.8, Z0, PI/2*(1 - u), { pas:.8, d:2.9, g:2.9 }); }
    return;
  }
  const px = S.player.x, cx = px + 1.5;
  if(t < T.sort) return;
  if(t < T.sol){ const u = (t - T.sort)/(T.sol - T.sort); pose(px + 1.5*u, .3*(1 - u) + Math.sin(u*PI)*.75, Z0, -PI/2*u, { pas:.8, d:2.6, g:2.6 }); return; }
  if(t < T.tourne){                                                       // il regarde la voiture, lève le hochet… et vlan
    const dem = lisse(t, T.sol, .35), k = lisse(t, T.leve, .4), v = clamp((t - T.coup + .1)/.1, 0, 1), re = lisse(t, T.coup + .25, .3); pose(cx, 0, Z0, -PI/2 + PI*dem, { d:.4 + 2.65*k - 1.75*v*(1 - re) - 2.4*re, g:.3 + .5*k*(1 - re), rx:-.12*k*(1 - v) + .2*v*(1 - re), rz:0 }); return;
  }
  const d = lisse(t, T.tourne, .4), m = Math.max(0, t - T.marche), w = m > 0 ? 1 : 0; pose(cx + Math.min(.5, m*.25), Math.abs(Math.sin(t*10.5))*.05*w, Z0 - m*2.1, PI/2*(1 - d), { pas:pas*w, rz:dandine*w, g:.3 - pas*.6*w, d:.3 + pas*.8*w });
}
// la caméra de la scène ; w = sa part, le reste est la vue normale
const _k = new THREE.PerspectiveCamera(), _t = new THREE.Vector3();
export function cameraBalade(cam, port, W, H){
  const a = S.scene, t = a.t, X = a.k === 'debut' ? LANE_X[2] : S.player.x, w = a.k === 'debut' ? 1 - lisse(t, T.part - .2, T.joue - T.part + .1) : lisse(t, .3, 2.1), m = a.k === 'fin' ? lisse(t, T.tourne, 2.4) : 0;
  if(a.k === 'debut'){ _k.position.set(X + 4.1 - .5*Math.min(1, t/3), 1.75, -ZP + (port ? 4.6 : 2.7)); _t.set(X + 1.15 - .8*lisse(t, 1.6, 1.8), port ? .95 : 1.2, -ZP - 1.7); }
  else { _k.position.set(X + 3.7 - 1.3*m, 1.7 + .35*m, -ZP + (port ? 4.4 : 2.8) + .7*m); _t.set(X + .75 + .55*m, (port ? .95 : 1.25) + .1*m, -ZP - 1.6 - 4*m); }
  const s = S.shake || 0; if(s){ _k.position.x += rand(-1, 1)*s*.2; _k.position.y += rand(-1, 1)*s*.2; } _k.lookAt(_t);
  cam.position.lerp(_k.position, w); cam.quaternion.slerp(_k.quaternion, w); cam.fov += ((port ? 56 : 48) - cam.fov)*w; cam.setViewOffset(W, H, 0, port ? -H*.04*(1 - w) : 0, W, H); cam.updateProjectionMatrix();
}
