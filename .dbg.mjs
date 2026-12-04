import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
const root="C:/Users/Laptop/Desktop/Touge";const profile=path.join(root,".chrome-dbg-"+process.pid);
const chrome=spawn("C:/Program Files/Google/Chrome/Application/chrome.exe",["--remote-debugging-port=0",`--user-data-dir=${profile}`,"--no-first-run","--no-default-browser-check","--window-size=1280,800","--autoplay-policy=no-user-gesture-required","http://127.0.0.1:8000/index.html"],{stdio:"ignore"});
chrome.on("exit",c=>console.log("CHROME EXIT",c));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let port=0;for(let i=0;i<80;i++){try{const p=path.join(profile,"DevToolsActivePort");if(fs.existsSync(p)){port=+fs.readFileSync(p,"utf8").split("\n")[0];if(port)break;}}catch{}await sleep(250);} console.log("PORT",port); if(!port){chrome.kill();process.exit(3);}
let info;for(let i=0;i<40;i++){try{const a=await(await fetch(`http://127.0.0.1:${port}/json`)).json();info=a.find(t=>t.type==="page"&&t.url.includes("index.html"));if(info)break;}catch(e){console.log("JSONERR",String(e));}await sleep(400);} console.log("PAGE",info&&info.url); if(!info){chrome.kill();process.exit(4);}
const ws=new WebSocket(info.webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=e=>j(new Error("WS "+String(e)));});let seq=0;const pend=new Map();
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pend.has(m.id)){const p=pend.get(m.id);pend.delete(m.id);m.error?p.j(new Error(JSON.stringify(m.error))):p.r(m.result);}};
const send=(method,params={})=>new Promise((r,j)=>{const id=++seq;pend.set(id,{r,j});ws.send(JSON.stringify({id,method,params}));});
const ev=async expression=>{const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)return {ERR:r.exceptionDetails.exception?.description||r.exceptionDetails.text};return r.result.value;};
await send("Page.enable");await send("Runtime.enable");
let ready=false;for(let i=0;i<80;i++){ready=await ev("!!(window.Touge&&Touge.ready)");if(ready===true)break;await sleep(300);} console.log("READY",ready);
console.log("KEYS",JSON.stringify(await ev(`({keys:Object.keys(window.Touge||{}),rig:!!(window.Touge&&Touge.rig),cockpit:!!(window.Touge&&Touge.rig&&Touge.rig.cockpit),started:window.Touge&&Touge.game&&Touge.game.started})`)));
await ev(`document.getElementById("startBtn")&&document.getElementById("startBtn").click()`);await sleep(4200);
console.log("AFTER",JSON.stringify(await ev(`(()=>{const T=window.Touge,c=T&&T.camera,r=T&&T.rig;const out={started:T&&T.game&&T.game.started,cd:T&&T.game&&T.game.countdown,speed:T&&T.player&&T.player.speed,cam:!!c,rig:!!r,cockpit:!!(r&&r.cockpit)};if(c)out.camPos=c.position.toArray();if(r&&r.cockpit){const V=c.position.constructor;const e=new V(),l=new V();r.cockpit.eye.getWorldPosition(e);r.cockpit.look.getWorldPosition(l);out.eye=e.toArray();out.look=l.toArray();}return out;})()`)));
await ev(`window.dispatchEvent(new KeyboardEvent("keydown",{code:"KeyC",bubbles:true}))`);await ev(`window.dispatchEvent(new KeyboardEvent("keyup",{code:"KeyC",bubbles:true}))`);await sleep(800);
console.log("COCKPIT",JSON.stringify(await ev(`(()=>{const T=window.Touge,c=T.camera,r=T.rig;const V=c.position.constructor;const out={chip:document.getElementById("cameraChip").textContent,cam:c.position.toArray(),fov:c.fov};if(r&&r.cockpit){const e=new V(),l=new V();r.cockpit.eye.getWorldPosition(e);r.cockpit.look.getWorldPosition(l);out.eye=e.toArray();out.look=l.toArray();out.dir=l.clone().sub(c.position).normalize().toArray();}return out;})()`)));
fs.mkdirSync(path.join(root,".review"),{recursive:true});const s=await send("Page.captureScreenshot",{format:"png"});fs.writeFileSync(path.join(root,".review","d_cockpit.png"),Buffer.from(s.data,"base64"));
await send("Browser.close").catch(()=>{});chrome.kill();process.exit(0);