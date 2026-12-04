import fs from "node:fs";
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const list=await(await fetch("http://127.0.0.1:9222/json/list")).json();
const t=list.find(x=>x.type==="page"&&x.url.includes("index.html"));if(!t){console.log("no tab");process.exit(1);}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let seq=0;const pend=new Map();
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pend.has(m.id)){const p=pend.get(m.id);pend.delete(m.id);m.error?p.j(new Error(JSON.stringify(m.error))):p.r(m.result);}};
const send=(method,params={})=>new Promise((r,j)=>{const id=++seq;pend.set(id,{r,j});ws.send(JSON.stringify({id,method,params}));});
const ev=async expression=>{const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)return {ERR:r.exceptionDetails.exception?.description||r.exceptionDetails.text};return r.result.value;};
const shot=async n=>{const s=await send("Page.captureScreenshot",{format:"png"});fs.writeFileSync("C:/Users/Laptop/Desktop/Touge/.review/"+n,Buffer.from(s.data,"base64"));};
const action=process.argv[2]||"status";
if(action==="reload"){await send("Page.reload",{ignoreCache:true});await sleep(500);}
const waitReady=async()=>{for(let i=0;i<80;i++){const r=await ev("!!(window.Touge&&Touge.ready&&!document.getElementById('startScreen').classList.contains('is-hidden'))");if(r===true)return true;await sleep(400);}return false;};
const script=process.argv[2]||"";
if(script==="ready"){console.log("ready",await waitReady());}
if(script==="press"){const code=process.argv[3];const hold=+(process.argv[4]||0);await ev(`window.dispatchEvent(new KeyboardEvent("keydown",{code:"${code}",bubbles:true}))`);if(hold){await sleep(hold);await ev(`window.dispatchEvent(new KeyboardEvent("keyup",{code:"${code}",bubbles:true}))`);}console.log("pressed",code);}
if(script==="eval"){const expr=Buffer.from(process.argv[3]||"","base64").toString("utf8");console.log(JSON.stringify(await ev(expr)));}
if(script==="shot"){await shot(process.argv[3]||"live.png");console.log("shot");ws.close();process.exit(0);}
ws.close();process.exit(0);