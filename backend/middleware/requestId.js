import crypto from 'crypto';
export default function requestId(req,res,next){
  const id=req.get('x-request-id')||crypto.randomUUID();
  req.requestId=id;
  res.setHeader('x-request-id',id);
  next();
}
