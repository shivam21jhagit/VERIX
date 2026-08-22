export class VerixClient {
 constructor({baseUrl,apiKey}){this.baseUrl=baseUrl.replace(/\/$/,'');this.apiKey=apiKey;}
 async request(path,options={}){const headers={...(options.headers||{}),'Content-Type':'application/json','X-VERIX-API-Key':this.apiKey};const r=await fetch(this.baseUrl+path,{...options,headers});const data=await r.json().catch(()=>({}));if(!r.ok)throw new Error(data.message||`VERIX request failed: ${r.status}`);return data;}
 verifyCredential(id){return this.request(`/api/status/${encodeURIComponent(id)}`)}
 getPlans(){return this.request('/api/growth/plans')}
}
