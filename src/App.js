import { useState, useEffect, useRef, useCallback } from "react";
import "./App.css";

// ── SVG Pixel-Art Characters ──────────────────────────────────────────────────
const PixelKazuya = () => (
  <svg viewBox="0 0 32 64" width="80" height="160" style={{imageRendering:"pixelated"}} xmlns="http://www.w3.org/2000/svg">
    {/* hair */}
    <rect x="10" y="0" width="12" height="4" fill="#111"/>
    <rect x="8"  y="2" width="16" height="4" fill="#111"/>
    {/* white streak */}
    <rect x="14" y="0" width="4" height="6" fill="#fff"/>
    {/* face */}
    <rect x="9"  y="6" width="14" height="12" fill="#c8855a"/>
    {/* eyes */}
    <rect x="11" y="9"  width="3" height="3" fill="#cc0000"/>
    <rect x="18" y="9"  width="3" height="3" fill="#cc0000"/>
    {/* mouth angry */}
    <rect x="12" y="15" width="8" height="2" fill="#7a3020"/>
    {/* neck */}
    <rect x="13" y="18" width="6" height="3" fill="#c8855a"/>
    {/* gi top black */}
    <rect x="6"  y="21" width="20" height="18" fill="#111"/>
    <rect x="10" y="21" width="4"  height="10" fill="#222"/>
    <rect x="18" y="21" width="4"  height="10" fill="#222"/>
    {/* red detail */}
    <rect x="13" y="21" width="6" height="14" fill="#cc0000"/>
    {/* belt */}
    <rect x="6"  y="37" width="20" height="4" fill="#cc0000"/>
    {/* arms */}
    <rect x="2"  y="21" width="5" height="16" fill="#111"/>
    <rect x="25" y="21" width="5" height="16" fill="#111"/>
    {/* fists */}
    <rect x="1"  y="37" width="6" height="5" fill="#c8855a"/>
    <rect x="25" y="37" width="6" height="5" fill="#c8855a"/>
    {/* pants */}
    <rect x="6"  y="41" width="9" height="16" fill="#222"/>
    <rect x="17" y="41" width="9" height="16" fill="#222"/>
    {/* boots */}
    <rect x="5"  y="57" width="10" height="7" fill="#111"/>
    <rect x="17" y="57" width="10" height="7" fill="#111"/>
    {/* devil marking */}
    <rect x="14" y="8"  width="4" height="1" fill="#cc0000"/>
  </svg>
);

const PixelJin = () => (
  <svg viewBox="0 0 32 64" width="80" height="160" style={{imageRendering:"pixelated"}} xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="0" width="12" height="6" fill="#111"/>
    <rect x="8"  y="3" width="16" height="5" fill="#111"/>
    <rect x="9"  y="8" width="14" height="11" fill="#d4956a"/>
    <rect x="11" y="11" width="3" height="3" fill="#1a1aff"/>
    <rect x="18" y="11" width="3" height="3" fill="#1a1aff"/>
    <rect x="12" y="16" width="8" height="2" fill="#8b3a20"/>
    <rect x="13" y="19" width="6" height="3" fill="#d4956a"/>
    {/* white gi */}
    <rect x="6"  y="22" width="20" height="18" fill="#eee"/>
    <rect x="12" y="22" width="8" height="18" fill="#ddd"/>
    {/* blue trim */}
    <rect x="6"  y="22" width="3"  height="18" fill="#0022cc"/>
    <rect x="23" y="22" width="3"  height="18" fill="#0022cc"/>
    <rect x="6"  y="38" width="20" height="3"  fill="#0022cc"/>
    {/* arms */}
    <rect x="2"  y="22" width="5" height="15" fill="#eee"/>
    <rect x="25" y="22" width="5" height="15" fill="#eee"/>
    <rect x="1"  y="37" width="6" height="5" fill="#d4956a"/>
    <rect x="25" y="37" width="6" height="5" fill="#d4956a"/>
    {/* pants black */}
    <rect x="6"  y="41" width="9" height="16" fill="#111"/>
    <rect x="17" y="41" width="9" height="16" fill="#111"/>
    <rect x="5"  y="57" width="10" height="7" fill="#0022cc"/>
    <rect x="17" y="57" width="10" height="7" fill="#0022cc"/>
  </svg>
);

const PixelNina = () => (
  <svg viewBox="0 0 32 64" width="80" height="160" style={{imageRendering:"pixelated"}} xmlns="http://www.w3.org/2000/svg">
    {/* blonde hair */}
    <rect x="8"  y="0" width="16" height="8" fill="#f0c040"/>
    <rect x="6"  y="5" width="4"  height="12" fill="#f0c040"/>
    <rect x="22" y="5" width="4"  height="12" fill="#f0c040"/>
    <rect x="9"  y="8" width="14" height="10" fill="#e8a07a"/>
    <rect x="11" y="11" width="3" height="3" fill="#44aaff"/>
    <rect x="18" y="11" width="3" height="3" fill="#44aaff"/>
    <rect x="13" y="16" width="6" height="1" fill="#cc4466"/>
    <rect x="13" y="18" width="6" height="3" fill="#e8a07a"/>
    {/* purple suit */}
    <rect x="7"  y="21" width="18" height="20" fill="#660088"/>
    <rect x="11" y="21" width="10" height="8"  fill="#880099"/>
    {/* arms */}
    <rect x="2"  y="21" width="6" height="14" fill="#660088"/>
    <rect x="24" y="21" width="6" height="14" fill="#660088"/>
    <rect x="2"  y="35" width="6" height="4"  fill="#e8a07a"/>
    <rect x="24" y="35" width="6" height="4"  fill="#e8a07a"/>
    {/* skirt */}
    <rect x="6"  y="41" width="20" height="8" fill="#880099"/>
    {/* legs */}
    <rect x="8"  y="49" width="6" height="12" fill="#e8a07a"/>
    <rect x="18" y="49" width="6" height="12" fill="#e8a07a"/>
    {/* boots */}
    <rect x="7"  y="57" width="8" height="7" fill="#330044"/>
    <rect x="17" y="57" width="8" height="7" fill="#330044"/>
  </svg>
);

const PixelPaul = () => (
  <svg viewBox="0 0 32 64" width="80" height="160" style={{imageRendering:"pixelated"}} xmlns="http://www.w3.org/2000/svg">
    {/* iconic flat-top hair */}
    <rect x="6"  y="0" width="20" height="2" fill="#ffaa00"/>
    <rect x="8"  y="2" width="16" height="6" fill="#ffaa00"/>
    <rect x="10" y="1" width="12" height="1" fill="#ffcc00"/>
    <rect x="9"  y="8" width="14" height="11" fill="#c87048"/>
    <rect x="11" y="11" width="3" height="3" fill="#333"/>
    <rect x="18" y="11" width="3" height="3" fill="#333"/>
    {/* scar */}
    <rect x="15" y="9"  width="2" height="4" fill="#a05030"/>
    <rect x="12" y="16" width="8" height="2" fill="#7a3020"/>
    <rect x="13" y="19" width="6" height="3" fill="#c87048"/>
    {/* orange gi */}
    <rect x="6"  y="22" width="20" height="18" fill="#ff6600"/>
    <rect x="12" y="22" width="8" height="18" fill="#ee5500"/>
    <rect x="6"  y="37" width="20" height="4"  fill="#cc4400"/>
    <rect x="2"  y="22" width="5" height="16" fill="#ff6600"/>
    <rect x="25" y="22" width="5" height="16" fill="#ff6600"/>
    <rect x="1"  y="38" width="6" height="5" fill="#c87048"/>
    <rect x="25" y="38" width="6" height="5" fill="#c87048"/>
    <rect x="6"  y="41" width="9" height="16" fill="#333"/>
    <rect x="17" y="41" width="9" height="16" fill="#333"/>
    <rect x="5"  y="57" width="10" height="7" fill="#222"/>
    <rect x="17" y="57" width="10" height="7" fill="#222"/>
  </svg>
);

const PixelKing = () => (
  <svg viewBox="0 0 32 64" width="80" height="160" style={{imageRendering:"pixelated"}} xmlns="http://www.w3.org/2000/svg">
    {/* jaguar mask */}
    <rect x="8"  y="2" width="16" height="14" fill="#d4a020"/>
    <rect x="6"  y="5" width="20" height="10" fill="#d4a020"/>
    {/* mask spots */}
    <rect x="9"  y="4"  width="3" height="3" fill="#111"/>
    <rect x="20" y="4"  width="3" height="3" fill="#111"/>
    <rect x="14" y="3"  width="4" height="2" fill="#111"/>
    {/* mask eyes glow */}
    <rect x="10" y="7"  width="4" height="4" fill="#ff4400"/>
    <rect x="18" y="7"  width="4" height="4" fill="#ff4400"/>
    <rect x="11" y="8"  width="2" height="2" fill="#ffaa00"/>
    <rect x="19" y="8"  width="2" height="2" fill="#ffaa00"/>
    {/* snout */}
    <rect x="12" y="13" width="8" height="4" fill="#c89010"/>
    <rect x="13" y="15" width="6" height="2" fill="#111"/>
    {/* neck + body leopard print */}
    <rect x="12" y="16" width="8" height="4" fill="#c87048"/>
    <rect x="5"  y="20" width="22" height="20" fill="#00aa44"/>
    {/* spots on suit */}
    <rect x="8"  y="22" width="3" height="3" fill="#008833"/>
    <rect x="14" y="25" width="3" height="3" fill="#008833"/>
    <rect x="21" y="22" width="3" height="3" fill="#008833"/>
    <rect x="8"  y="31" width="3" height="3" fill="#008833"/>
    <rect x="21" y="31" width="3" height="3" fill="#008833"/>
    {/* arms */}
    <rect x="1"  y="20" width="5" height="16" fill="#00aa44"/>
    <rect x="26" y="20" width="5" height="16" fill="#00aa44"/>
    <rect x="1"  y="36" width="5" height="5"  fill="#c87048"/>
    <rect x="26" y="36" width="5" height="5"  fill="#c87048"/>
    <rect x="5"  y="40" width="22" height="4"  fill="#007733"/>
    <rect x="5"  y="44" width="9" height="14" fill="#111"/>
    <rect x="18" y="44" width="9" height="14" fill="#111"/>
    <rect x="4"  y="57" width="11" height="7" fill="#222"/>
    <rect x="17" y="57" width="11" height="7" fill="#222"/>
  </svg>
);

const PixelHwoarang = () => (
  <svg viewBox="0 0 32 64" width="80" height="160" style={{imageRendering:"pixelated"}} xmlns="http://www.w3.org/2000/svg">
    {/* spiky red hair */}
    <rect x="9"  y="0" width="14" height="3"  fill="#cc2200"/>
    <rect x="7"  y="1" width="4"  height="7"  fill="#cc2200"/>
    <rect x="11" y="0" width="3"  height="8"  fill="#ff3300"/>
    <rect x="18" y="0" width="3"  height="7"  fill="#ff3300"/>
    <rect x="22" y="1" width="3"  height="5"  fill="#cc2200"/>
    <rect x="9"  y="7" width="14" height="11" fill="#d4956a"/>
    <rect x="11" y="10" width="3" height="3" fill="#cc2200"/>
    <rect x="18" y="10" width="3" height="3" fill="#cc2200"/>
    <rect x="12" y="15" width="8" height="2" fill="#8b3a20"/>
    <rect x="13" y="18" width="6" height="3" fill="#d4956a"/>
    {/* red/white taekwondo dobok */}
    <rect x="6"  y="21" width="20" height="18" fill="#fff"/>
    <rect x="6"  y="21" width="6"  height="18" fill="#cc0000"/>
    <rect x="20" y="21" width="6"  height="18" fill="#cc0000"/>
    <rect x="6"  y="37" width="20" height="4"  fill="#cc0000"/>
    <rect x="2"  y="21" width="5" height="15" fill="#fff"/>
    <rect x="25" y="21" width="5" height="15" fill="#fff"/>
    <rect x="1"  y="36" width="5" height="5"  fill="#d4956a"/>
    <rect x="26" y="36" width="5" height="5"  fill="#d4956a"/>
    <rect x="6"  y="41" width="9" height="16" fill="#fff"/>
    <rect x="17" y="41" width="9" height="16" fill="#fff"/>
    <rect x="5"  y="57" width="10" height="7" fill="#cc0000"/>
    <rect x="17" y="57" width="10" height="7" fill="#cc0000"/>
  </svg>
);

const PixelHeihachi = () => (
  <svg viewBox="0 0 32 64" width="80" height="160" style={{imageRendering:"pixelated"}} xmlns="http://www.w3.org/2000/svg">
    {/* old man white hair */}
    <rect x="8"  y="0" width="16" height="4" fill="#eee"/>
    <rect x="6"  y="2" width="4"  height="8" fill="#eee"/>
    <rect x="22" y="2" width="4"  height="8" fill="#eee"/>
    <rect x="9"  y="6" width="14" height="12" fill="#c8805a"/>
    <rect x="11" y="9"  width="3" height="3" fill="#222"/>
    <rect x="18" y="9"  width="3" height="3" fill="#222"/>
    {/* eyebrows */}
    <rect x="10" y="8" width="5" height="1" fill="#111"/>
    <rect x="17" y="8" width="5" height="1" fill="#111"/>
    <rect x="12" y="15" width="8" height="2" fill="#7a3020"/>
    <rect x="13" y="18" width="6" height="3" fill="#c8805a"/>
    {/* fundoshi / training belt look */}
    <rect x="5"  y="21" width="22" height="20" fill="#c87020"/>
    <rect x="12" y="21" width="8"  height="8"  fill="#fff"/>
    <rect x="5"  y="38" width="22" height="4"  fill="#c87020"/>
    <rect x="1"  y="21" width="5" height="14" fill="#c8805a"/>
    <rect x="26" y="21" width="5" height="14" fill="#c8805a"/>
    <rect x="0"  y="35" width="6" height="6"  fill="#c8805a"/>
    <rect x="26" y="35" width="6" height="6"  fill="#c8805a"/>
    <rect x="5"  y="42" width="9" height="16" fill="#111"/>
    <rect x="18" y="42" width="9" height="16" fill="#111"/>
    <rect x="4"  y="57" width="11" height="7" fill="#333"/>
    <rect x="17" y="57" width="11" height="7" fill="#333"/>
  </svg>
);

const PixelLaw = () => (
  <svg viewBox="0 0 32 64" width="80" height="160" style={{imageRendering:"pixelated"}} xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="0" width="12" height="6" fill="#111"/>
    <rect x="8"  y="3" width="16" height="5" fill="#111"/>
    <rect x="9"  y="8" width="14" height="11" fill="#d09060"/>
    <rect x="11" y="11" width="3" height="3" fill="#333"/>
    <rect x="18" y="11" width="3" height="3" fill="#333"/>
    <rect x="12" y="16" width="8" height="2" fill="#8b3a20"/>
    <rect x="13" y="19" width="6" height="3" fill="#d09060"/>
    {/* yellow gi */}
    <rect x="6"  y="22" width="20" height="18" fill="#ddcc00"/>
    <rect x="12" y="22" width="8"  height="18" fill="#ccbb00"/>
    <rect x="6"  y="37" width="20" height="4"  fill="#333"/>
    <rect x="2"  y="22" width="5" height="16" fill="#ddcc00"/>
    <rect x="25" y="22" width="5" height="16" fill="#ddcc00"/>
    <rect x="1"  y="38" width="6" height="5"  fill="#d09060"/>
    <rect x="25" y="38" width="6" height="5"  fill="#d09060"/>
    <rect x="6"  y="41" width="9" height="16" fill="#111"/>
    <rect x="17" y="41" width="9" height="16" fill="#111"/>
    <rect x="5"  y="57" width="10" height="7" fill="#222"/>
    <rect x="17" y="57" width="10" height="7" fill="#222"/>
  </svg>
);

const charComponents = {
  kazuya: PixelKazuya,
  jin: PixelJin,
  nina: PixelNina,
  paul: PixelPaul,
  king: PixelKing,
  hwoarang: PixelHwoarang,
  heihachi: PixelHeihachi,
  law: PixelLaw,
};

const characters = [
  { id:"kazuya",   name:"KAZUYA",   clan:"MISHIMA",        color:"#ff2200", origin:"JAPAN",   style:"MISHIMA STYLE KARATE",      hp:100, power:95, speed:80 },
  { id:"jin",      name:"JIN",      clan:"KAZAMA",         color:"#2244ff", origin:"JAPAN",   style:"TRADITIONAL KARATE",        hp:100, power:88, speed:90 },
  { id:"nina",     name:"NINA",     clan:"WILLIAMS",       color:"#cc44ff", origin:"IRELAND", style:"ASSASSIN MARTIAL ARTS",     hp:85,  power:78, speed:98 },
  { id:"paul",     name:"PAUL",     clan:"PHOENIX",        color:"#ff7700", origin:"USA",     style:"JUDO / STREET FIGHTING",    hp:110, power:99, speed:72 },
  { id:"king",     name:"KING",     clan:"THE BEAST",      color:"#00dd55", origin:"MEXICO",  style:"PROFESSIONAL WRESTLING",    hp:115, power:96, speed:74 },
  { id:"hwoarang", name:"HWOARANG", clan:"RED LIGHTNING",  color:"#ff3300", origin:"KOREA",   style:"TAEKWONDO",                 hp:90,  power:82, speed:99 },
  { id:"heihachi", name:"HEIHACHI", clan:"MISHIMA",        color:"#cccccc", origin:"JAPAN",   style:"MISHIMA STYLE KARATE",      hp:105, power:97, speed:75 },
  { id:"law",      name:"LAW",      clan:"MARSHALL",       color:"#ffdd00", origin:"USA",     style:"JEET KUNE DO",              hp:88,  power:83, speed:94 },
];

const menuItems = [
  { label:"ARCADE BATTLE",   icon:"⚔" },
  { label:"VERSUS MODE",     icon:"👥" },
  { label:"ONLINE BATTLE",   icon:"🌐" },
  { label:"CUSTOMIZATION",   icon:"🎨" },
  { label:"GALLERY",         icon:"🖼" },
  { label:"OPTIONS",         icon:"⚙" },
];

// ── 8-BIT MINI GAME ───────────────────────────────────────────────────────────
const GAME_W = 480, GAME_H = 200;

function BitGame({ onBack }) {
  const canvasRef = useRef(null);
  const stateRef  = useRef({
    p1: { x:60, y:140, vx:0, vy:0, onGround:true, hp:100, facing:1,
          anim:0, animTimer:0, blocking:false, attacking:false, atkFrame:0 },
    p2: { x:380, y:140, vx:0, vy:0, onGround:true, hp:100, facing:-1,
          anim:0, animTimer:0, blocking:false, attacking:false, atkFrame:0 },
    keys:{}, frame:0, winner:null,
  });
  const rafRef = useRef(null);

  const drawFighter = useCallback((ctx, f, color, label) => {
    const x = f.x, y = f.y, dir = f.facing;
    ctx.save();
    ctx.translate(x, y);
    if (dir < 0) { ctx.scale(-1,1); }
    // body
    ctx.fillStyle = color;
    ctx.fillRect(-12, -50, 24, 30);
    // head
    ctx.fillStyle = "#d4956a";
    ctx.fillRect(-8, -68, 16, 16);
    // hair
    ctx.fillStyle = "#111";
    ctx.fillRect(-8, -72, 16, 8);
    // eyes
    ctx.fillStyle = color;
    ctx.fillRect(-5, -64, 4, 4);
    ctx.fillRect( 2, -64, 4, 4);
    // legs
    ctx.fillStyle = "#222";
    const legOff = f.anim ? Math.sin(f.animTimer*0.3)*8 : 0;
    ctx.fillRect(-10, -20, 9, 20 + legOff);
    ctx.fillRect(  1, -20, 9, 20 - legOff);
    // arm attack
    ctx.fillStyle = color;
    if (f.attacking) {
      ctx.fillRect(dir > 0 ? 12 : -36, -46, 24, 10);
    } else {
      ctx.fillRect(-16, -48, 6, 16);
      ctx.fillRect( 10, -48, 6, 16);
    }
    // block shield
    if (f.blocking) {
      ctx.fillStyle = "rgba(100,180,255,0.5)";
      ctx.fillRect(-18, -72, 36, 72);
    }
    ctx.restore();
    // name tag
    ctx.fillStyle = "#fff";
    ctx.font = "bold 10px monospace";
    ctx.textAlign = "center";
    ctx.fillText(label, x, y - 80);
    // hp bar bg
    const barX = label==="P1" ? 20 : GAME_W-120;
    ctx.fillStyle = "#333";
    ctx.fillRect(barX, 14, 100, 10);
    ctx.fillStyle = f.hp > 50 ? "#00ee44" : f.hp > 25 ? "#ffaa00" : "#ff2200";
    ctx.fillRect(barX, 14, f.hp, 10);
    ctx.strokeStyle="#fff"; ctx.lineWidth=1;
    ctx.strokeRect(barX, 14, 100, 10);
    ctx.fillStyle="#fff"; ctx.font="bold 9px monospace"; ctx.textAlign="center";
    ctx.fillText(label, barX+50, 11);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const s = stateRef.current;

    const onKey = (e, down) => { s.keys[e.code] = down; };
    window.addEventListener("keydown", e => onKey(e, true));
    window.addEventListener("keyup",   e => onKey(e, false));

    const loop = () => {
      s.frame++;
      const p1=s.p1, p2=s.p2, k=s.keys;

      if (!s.winner) {
        // P1 controls: WASD + F attack + G block
        p1.blocking = !!k["KeyG"];
        if (k["KeyA"]) { p1.vx=-3; p1.facing=-1; p1.anim=1; }
        else if (k["KeyD"]) { p1.vx=3; p1.facing=1; p1.anim=1; }
        else { p1.vx*=0.7; p1.anim=0; }
        if (k["KeyW"] && p1.onGround) { p1.vy=-12; p1.onGround=false; }
        if (k["KeyF"] && !p1.attacking) { p1.attacking=true; p1.atkFrame=0; }
        if (p1.attacking) {
          p1.atkFrame++;
          if (p1.atkFrame>12) p1.attacking=false;
          if (p1.atkFrame===6) {
            const dx=p2.x-p1.x, dy=p2.y-p1.y;
            if (Math.abs(dx)<60 && Math.abs(dy)<60 && !p2.blocking) {
              p2.hp=Math.max(0,p2.hp-8);
              p2.vx=p1.facing*5;
            }
          }
        }

        // P2 controls: arrows + , attack + . block
        p2.blocking = !!k["Period"];
        if (k["ArrowLeft"])  { p2.vx=-3; p2.facing=-1; p2.anim=1; }
        else if (k["ArrowRight"]) { p2.vx=3; p2.facing=1; p2.anim=1; }
        else { p2.vx*=0.7; p2.anim=0; }
        if (k["ArrowUp"] && p2.onGround) { p2.vy=-12; p2.onGround=false; }
        if (k["Comma"] && !p2.attacking) { p2.attacking=true; p2.atkFrame=0; }
        if (p2.attacking) {
          p2.atkFrame++;
          if (p2.atkFrame>12) p2.attacking=false;
          if (p2.atkFrame===6) {
            const dx=p1.x-p2.x, dy=p1.y-p2.y;
            if (Math.abs(dx)<60 && Math.abs(dy)<60 && !p1.blocking) {
              p1.hp=Math.max(0,p1.hp-8);
              p1.vx=p2.facing*5;
            }
          }
        }

        [p1,p2].forEach(p => {
          p.x+=p.vx; p.y+=p.vy; p.vy+=0.7;
          p.animTimer++;
          if (p.y>=140) { p.y=140; p.vy=0; p.onGround=true; }
          p.x=Math.max(20, Math.min(GAME_W-20, p.x));
        });

        if (p1.hp<=0) s.winner="P2 WINS!";
        if (p2.hp<=0) s.winner="P1 WINS!";
      }

      // ── Draw ──
      // sky gradient
      const grad = ctx.createLinearGradient(0,0,0,GAME_H);
      grad.addColorStop(0,"#0a0a1f"); grad.addColorStop(1,"#1a0505");
      ctx.fillStyle=grad;
      ctx.fillRect(0,0,GAME_W,GAME_H);

      // arena floor
      ctx.fillStyle="#330000";
      ctx.fillRect(0,155,GAME_W,GAME_H-155);
      ctx.fillStyle="#550000";
      ctx.fillRect(0,155,GAME_W,4);
      // floor tiles
      for(let i=0;i<GAME_W;i+=40){
        ctx.fillStyle="rgba(255,0,0,0.08)";
        ctx.fillRect(i,155,2,GAME_H-155);
      }

      // crowd pixel silhouettes
      ctx.fillStyle="rgba(80,0,0,0.6)";
      for(let i=0;i<GAME_W;i+=14){
        const h=12+Math.sin(i*0.7+s.frame*0.03)*4;
        ctx.fillRect(i,130-h,10,h+26);
      }

      // scanlines
      ctx.fillStyle="rgba(0,0,0,0.15)";
      for(let y=0;y<GAME_H;y+=2) ctx.fillRect(0,y,GAME_W,1);

      drawFighter(ctx, p1, "#cc0000","P1");
      drawFighter(ctx, p2, "#0044ff","P2");

      // ROUND timer
      const timeLeft = Math.max(0, 99 - Math.floor(s.frame/60));
      ctx.fillStyle="#ffcc00";
      ctx.font="bold 20px monospace";
      ctx.textAlign="center";
      ctx.fillText(timeLeft, GAME_W/2, 30);
      ctx.font="bold 12px monospace";
      ctx.fillText("TEKKEN 8-BIT", GAME_W/2, 44);

      // vignette
      const vig=ctx.createRadialGradient(GAME_W/2,GAME_H/2,80,GAME_W/2,GAME_H/2,GAME_W/1.5);
      vig.addColorStop(0,"transparent"); vig.addColorStop(1,"rgba(0,0,0,0.5)");
      ctx.fillStyle=vig; ctx.fillRect(0,0,GAME_W,GAME_H);

      if (s.winner) {
        ctx.fillStyle="rgba(0,0,0,0.6)";
        ctx.fillRect(0,0,GAME_W,GAME_H);
        ctx.fillStyle="#ffcc00";
        ctx.font="bold 28px monospace";
        ctx.textAlign="center";
        ctx.fillText(s.winner, GAME_W/2, GAME_H/2-10);
        ctx.font="12px monospace";
        ctx.fillStyle="#fff";
        ctx.fillText("Press R to restart", GAME_W/2, GAME_H/2+18);
        if (s.keys["KeyR"]) {
          s.p1={x:60,y:140,vx:0,vy:0,onGround:true,hp:100,facing:1,anim:0,animTimer:0,blocking:false,attacking:false,atkFrame:0};
          s.p2={x:380,y:140,vx:0,vy:0,onGround:true,hp:100,facing:-1,anim:0,animTimer:0,blocking:false,attacking:false,atkFrame:0};
          s.winner=null; s.frame=0;
        }
      }

      if (timeLeft===0 && !s.winner) {
        s.winner = p1.hp > p2.hp ? "P1 WINS!" : p2.hp > p1.hp ? "P2 WINS!" : "DRAW!";
      }

      rafRef.current=requestAnimationFrame(loop);
    };
    rafRef.current=requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("keydown", e=>onKey(e,true));
      window.removeEventListener("keyup",   e=>onKey(e,false));
    };
  }, [drawFighter]);

  return (
    <div className="game8-screen">
      <div className="game8-header">
        <span className="game8-title">◀ TEKKEN 8-BIT ARCADE ▶</span>
        <button className="back-btn-sm" onClick={onBack}>EXIT</button>
      </div>
      <canvas ref={canvasRef} width={GAME_W} height={GAME_H} className="game8-canvas"/>
      <div className="game8-controls">
        <div className="ctrl-col">
          <span className="ctrl-tag">P1 — KAZUYA</span>
          <span><kbd>A</kbd><kbd>D</kbd> Move &nbsp; <kbd>W</kbd> Jump &nbsp; <kbd>F</kbd> Attack &nbsp; <kbd>G</kbd> Block</span>
        </div>
        <div className="ctrl-col right">
          <span className="ctrl-tag">P2 — JIN</span>
          <span><kbd>◀</kbd><kbd>▶</kbd> Move &nbsp; <kbd>▲</kbd> Jump &nbsp; <kbd>,</kbd> Attack &nbsp; <kbd>.</kbd> Block</span>
        </div>
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [screen,      setScreen]      = useState("title");
  const [menuIdx,     setMenuIdx]     = useState(0);
  const [selectedChar,setSelectedChar]= useState(null);
  const [flash,       setFlash]       = useState(false);
  const [particles,   setParticles]   = useState([]);
  const [titleBlink,  setTitleBlink]  = useState(true);

  useEffect(() => {
    setParticles(Array.from({length:40},(_,i)=>({
      id:i, x:Math.random()*100, y:Math.random()*100,
      size:Math.random()*4+1, speed:Math.random()*4+2,
      opacity:Math.random()*0.5+0.1, hue:Math.random()>0.5?0:30,
    })));
    const t=setInterval(()=>setTitleBlink(b=>!b),600);
    return ()=>clearInterval(t);
  },[]);

  const flash2screen = (next) => {
    setFlash(true);
    setTimeout(()=>{ setFlash(false); setScreen(next); },350);
  };

  return (
    <div className="tk-root">
      {flash && <div className="flash"/>}

      {/* particles */}
      <div className="particles" aria-hidden>
        {particles.map(p=>(
          <div key={p.id} className="particle"
            style={{left:`${p.x}%`,top:`${p.y}%`,width:p.size,height:p.size,
              opacity:p.opacity,animationDuration:`${p.speed}s`,
              background:`hsl(${p.hue},100%,55%)`}}/>
        ))}
      </div>

      {/* ── TITLE SCREEN ── */}
      {screen==="title" && (
        <div className="title-screen">
          {/* dynamic bg lines */}
          <div className="title-lines" aria-hidden>
            {Array.from({length:8},(_,i)=>(
              <div key={i} className="title-line" style={{animationDelay:`${i*0.4}s`,left:`${i*13}%`}}/>
            ))}
          </div>
          <div className="title-inner">
            <div className="studio-badge">BANDAI NAMCO PRESENTS</div>
            <div className="tk-logo">
              {"TEKKEN".split("").map((c,i)=>(
                <span key={i} style={{animationDelay:`${i*0.08}s`}}>{c}</span>
              ))}
            </div>
            <div className="tk-num">7</div>
            <div className="tk-sub">THE KING OF IRON FIST TOURNAMENT</div>

            <div className="divider-line"/>

            <div className="student-badge">
              <div className="sb-label">PLAYER</div>
              <div className="sb-name">ABDULLAH DUWIPUTRO</div>
              <div className="sb-class">KELAS D &nbsp;·&nbsp; UNIVERSITAS MUHAMMADIYAH YOGYAKARTA</div>
            </div>

            <div className="divider-line"/>

            <button className={`press-start ${titleBlink?"blink":""}`} onClick={()=>flash2screen("menu")}>
              ▶ &nbsp; PRESS START &nbsp; ◀
            </button>

            <div className="title-credits">© BANDAI NAMCO — PRAKTIKUM PDW MODUL 14</div>
          </div>
        </div>
      )}

      {/* ── MAIN MENU ── */}
      {screen==="menu" && (
        <div className="menu-screen">
          <div className="menu-left-panel">
            <div className="menu-logo">TEKKEN <span>7</span></div>
            <div className="menu-player-info">
              <div className="mpi-label">LOGGED IN AS</div>
              <div className="mpi-name">ABDULLAH DUWIPUTRO</div>
              <div className="mpi-class">KELAS D</div>
              <div className="mpi-rank">★ IRON FIST RANK ★</div>
            </div>
            <div className="menu-decoration" aria-hidden>
              {[...Array(6)].map((_,i)=>(
                <div key={i} className="deco-bar" style={{width:`${40+i*10}%`,animationDelay:`${i*0.1}s`}}/>
              ))}
            </div>
          </div>

          <div className="menu-right-panel">
            <div className="menu-subtitle">— SELECT MODE —</div>
            {menuItems.map((m,i)=>(
              <button key={i}
                className={`menu-item ${menuIdx===i?"active":""}`}
                onMouseEnter={()=>setMenuIdx(i)}
                onClick={()=>{
                  setMenuIdx(i);
                  if(i===0||i===1) flash2screen("character");
                  else if(i===5) flash2screen("game8bit");
                }}
              >
                <span className="mi-num">0{i+1}</span>
                <span className="mi-icon">{m.icon}</span>
                <span className="mi-label">{m.label}</span>
                {i===5 && <span className="mi-new">8-BIT!</span>}
                <span className="mi-arrow">▶</span>
              </button>
            ))}
            <button className="back-btn" onClick={()=>flash2screen("title")}>← BACK TO TITLE</button>
          </div>
        </div>
      )}

      {/* ── CHARACTER SELECT ── */}
      {screen==="character" && (
        <div className="char-screen">
          <div className="char-header">
            <div className="char-title-text">SELECT YOUR FIGHTER</div>
            <div className="char-player-badge">▸ ABDULLAH DUWIPUTRO / KELAS D ◂</div>
          </div>

          <div className="char-body">
            {/* big preview */}
            <div className="char-preview">
              {selectedChar ? (
                <>
                  <div className="preview-glow" style={{background:`radial-gradient(ellipse at 50% 80%, ${selectedChar.color}55, transparent 65%)`}}/>
                  <div className="preview-sprite">
                    {(() => { const C=charComponents[selectedChar.id]; return <C/>; })()}
                  </div>
                  <div className="preview-name" style={{color:selectedChar.color}}>{selectedChar.name}</div>
                  <div className="preview-clan">{selectedChar.clan}</div>
                  <div className="preview-origin">🌏 {selectedChar.origin}</div>
                  <div className="preview-style">🥋 {selectedChar.style}</div>
                  <div className="preview-stats">
                    {[["PWR",selectedChar.power],["SPD",selectedChar.speed],["HP",selectedChar.hp]].map(([l,v])=>(
                      <div key={l} className="stat-row">
                        <span className="stat-label">{l}</span>
                        <div className="stat-bar"><div className="stat-fill" style={{width:`${v}%`,background:selectedChar.color}}/></div>
                        <span className="stat-val">{v}</span>
                      </div>
                    ))}
                  </div>
                  <button className="confirm-btn" style={{"--cc":selectedChar.color}}
                    onClick={()=>alert(`${selectedChar.name} SELECTED!\nFIGHT!`)}>
                    ⚔ CONFIRM FIGHTER ⚔
                  </button>
                </>
              ) : (
                <div className="preview-empty">
                  <div className="preview-question">?</div>
                  <div className="preview-hint">SELECT A FIGHTER</div>
                </div>
              )}
            </div>

            {/* grid */}
            <div className="char-grid">
              {characters.map(ch=>{
                const C=charComponents[ch.id];
                return (
                  <button key={ch.id}
                    className={`char-card ${selectedChar?.id===ch.id?"sel":""}`}
                    style={{"--cc":ch.color}}
                    onClick={()=>setSelectedChar(ch)}
                  >
                    <div className="cc-portrait"><C/></div>
                    <div className="cc-name" style={{color:ch.color}}>{ch.name}</div>
                    <div className="cc-clan">{ch.clan}</div>
                    {selectedChar?.id===ch.id && <div className="cc-selected-ring"/>}
                  </button>
                );
              })}
            </div>
          </div>

          <button className="back-btn" onClick={()=>flash2screen("menu")}>← BACK</button>
        </div>
      )}

      {/* ── 8-BIT GAME ── */}
      {screen==="game8bit" && <BitGame onBack={()=>flash2screen("menu")}/>}
    </div>
  );
}