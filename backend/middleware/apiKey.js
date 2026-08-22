import crypto from 'crypto';
import ApiKey from '../models/ApiKey.js';
import Organization from '../models/Organization.js';
export async function requireApiKey(req,res,next){
 const raw=req.get('x-api-key')||req.query.api_key;
 if(!raw)return res.status(401).json({message:'API key required'});
 const hash=crypto.createHash('sha256').update(raw).digest('hex');
 const key=await ApiKey.findOne({hash,revokedAt:null});
 if(!key)return res.status(401).json({message:'Invalid or revoked API key'});
 const org=await Organization.findById(key.organization);
 if(!org)return res.status(401).json({message:'Organization unavailable'});
 key.lastUsedAt=new Date();await key.save();
 req.apiKey=key;req.organization=org;next();
}
