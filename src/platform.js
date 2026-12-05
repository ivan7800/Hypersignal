export const GRAPHICS = Object.freeze({low:.75,balanced:1,high:1.6});
export function graphicsScale(preset='balanced',dpr=1,software=false){
  const limit=Object.hasOwn(GRAPHICS,preset)?GRAPHICS[preset]:GRAPHICS.balanced;
  return Math.min(Number.isFinite(dpr)&&dpr>0?dpr:1,limit,software?1:Infinity);
}
export function activeGamepad(pads=[]){return Array.from(pads||[]).find(p=>p&&p.connected!==false)||null}
export function stickAxis(value,deadzone=.15){
  const n=Number.isFinite(value)?Math.max(-1,Math.min(1,value)):0;
  const d=Number.isFinite(deadzone)?Math.max(0,Math.min(.9,deadzone)):.15;
  return Math.abs(n)<=d?0:Math.sign(n)*(Math.abs(n)-d)/(1-d);
}
export function padInput(p,deadzone=.15){
  const pressed=i=>!!p?.buttons?.[i]?.pressed;
  const dpad=Number(pressed(15))-Number(pressed(14));
  return {axis:dpad||stickAxis(p?.axes?.[0],deadzone),fire:pressed(0)||pressed(7),jump:pressed(1),start:pressed(9),up:pressed(12),down:pressed(13)};
}
export function readPlatformPrefs(storage,reduce=false){
  const defaults={quality:'balanced',deadzone:.15,reduced:!!reduce,glow:true};
  try{const p=JSON.parse(storage?.getItem('hyper81-platform-r11')||'{}');
    return {quality:Object.hasOwn(GRAPHICS,p.quality)?p.quality:defaults.quality,deadzone:Number.isFinite(p.deadzone)?Math.max(.05,Math.min(.4,p.deadzone)):defaults.deadzone,reduced:typeof p.reduced==='boolean'?p.reduced:defaults.reduced,glow:typeof p.glow==='boolean'?p.glow:defaults.glow};
  }catch{return defaults}
}
export function savePlatformPrefs(storage,prefs){try{if(!storage)return false;storage.setItem('hyper81-platform-r11',JSON.stringify(prefs));return true}catch{return false}}

// Directional menu navigation must not skip disabled campaign levels.
export function nextEnabledOption(options,index,direction){
  const step=Math.sign(direction);if(!step)return index;
  for(let i=index+step;i>=0&&i<options.length;i+=step){if(!options[i].disabled)return i}
  return index;
}
