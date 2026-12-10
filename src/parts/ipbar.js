/* visitor IP strip: only on the Netlify deploy, when site.visitorIp is true (netlify/functions/visit.mjs) */
let VIS=null;
function visText(){return VIS.ip+(VIS.where?' ('+VIS.where+')':'')}
(async()=>{
 try{
  if(!PF.visitorIp||!/^https?:$/.test(location.protocol)||/(^|\.)(claude\.ai|claudeusercontent\.com)$/.test(location.hostname))return;
  const r=await fetch('/api/visit',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(4000)});
  if(!r.ok||!/json/.test(r.headers.get('content-type')||''))return;
  const d=await r.json();
  if(!d||typeof d.ip!=='string'||!/^[0-9a-fA-F:.]{3,45}$/.test(d.ip))return;
  const s=v=>typeof v==='string'?v.replace(/[^\p{L}\p{N} .,'()-]/gu,'').slice(0,60):'';
  VIS={ip:d.ip,where:[s(d.city),s(d.cc)].filter(Boolean).join(', ')};
  $('ipv').textContent=visText();$('ipst').hidden=false;$('ipnote').hidden=false;
 }catch(e){}
})();
