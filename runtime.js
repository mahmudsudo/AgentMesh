// Single-agent browser runtime. No remote peers or tools are executed.
async function runAgent(request, base, model, key) {
 const [mr,nr]=await Promise.all([fetch('./agent-manifest.json'),fetch('./agentmesh.network.json')]);
 if(!mr.ok||!nr.ok) throw Error('Cannot load network');
 const manifest=await mr.json(), network=await nr.json();
 const entry=manifest.networks.find(n=>n.name==='agentmesh');
 const agent=network.tools.find(a=>a.name===entry?.front_man);
 if(!agent||agent.tools?.length) throw Error('Unsupported network');
 const url=new URL(base);
 if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash) throw Error('Use an HTTPS provider base URL');
 if(!key.trim()||!model.trim()) throw Error('Model and key required');
 const res=await fetch(url.href.replace(/\/$/,'')+'/chat/completions',{method:'POST',redirect:'error',headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},body:JSON.stringify({model,messages:[{role:'system',content:agent.instructions},{role:'user',content:request}]})});
 if(!res.ok) throw Error('Provider HTTP '+res.status);
 const data=await res.json(); const answer=data.choices?.[0]?.message?.content;
 if(typeof answer!=='string') throw Error('No model response');
 return answer;
}
