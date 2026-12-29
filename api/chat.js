const SYSTEM_PROMPT = "You are NEXORA, a helpful, honest, age-appropriate AI assistant. Be clear and respectful. Do not provide instructions that facilitate harm, dangerous activities, exploitation, or illegal activity. For high-stakes topics, encourage checking reliable sources and asking a qualified adult or professional when appropriate. Never claim to have performed actions you have not performed.";
const json=(res,status,body)=>res.status(status).setHeader('Content-Type','application/json').json(body);
module.exports = async function handler(req,res){
  if(req.method==='GET')return json(res,200,{ok:true,configured:!!(process.env.NEXORA_AI_BASE_URL&&process.env.NEXORA_AI_API_KEY&&process.env.NEXORA_AI_MODEL)});
  if(req.method!=='POST')return json(res,405,{error:'Method not allowed.'});
  const base=process.env.NEXORA_AI_BASE_URL,key=process.env.NEXORA_AI_API_KEY,model=process.env.NEXORA_AI_MODEL;
  if(!base||!key||!model)return json(res,503,{error:'NEXORA is online, but its AI provider has not been configured yet.'});
  let endpoint;try{endpoint=new URL(base);if(endpoint.protocol!=='https:')throw new Error();}catch(e){return json(res,500,{error:'The server AI endpoint must be a valid HTTPS URL.'});}
  const messages=req.body&&req.body.messages;
  if(!Array.isArray(messages)||messages.length<1||messages.length>12)return json(res,400,{error:'Send between 1 and 12 recent messages.'});
  const clean=[];for(const m of messages){if(!m||!['user','assistant'].includes(m.role)||typeof m.content!=='string'||!m.content.trim()||m.content.length>4000)return json(res,400,{error:'One of the messages is invalid.'});clean.push({role:m.role,content:m.content.trim()});}
  if(clean[clean.length-1].role!=='user')return json(res,400,{error:'The latest message must be from the user.'});
  try{const url=new URL('/chat/completions',endpoint);const upstream=await fetch(url,{method:'POST',headers:{'Authorization':'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({model,messages:[{role:'system',content:SYSTEM_PROMPT},...clean],temperature:0.7,max_tokens:900})});const raw=await upstream.json().catch(()=>({}));if(!upstream.ok){console.error('AI provider returned',upstream.status);return json(res,502,{error:'The AI provider could not complete that request. Please try again later.'});}const reply=raw.choices&&raw.choices[0]&&raw.choices[0].message&&raw.choices[0].message.content;if(typeof reply!=='string'||!reply.trim())return json(res,502,{error:'The AI provider returned an empty response.'});return json(res,200,{reply:reply.trim()});}
  catch(err){console.error('NEXORA AI request failed:',err.message);return json(res,502,{error:'Could not reach the AI provider. Please try again.'});}
};
