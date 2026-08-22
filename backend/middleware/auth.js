import jwt from "jsonwebtoken";
export function requireAuth(req,res,next){const h=req.headers.authorization||"";const token=h.startsWith("Bearer ")?h.slice(7):null;if(!token)return res.status(401).json({message:"Authentication required"});try{const p=jwt.verify(token,process.env.JWT_SECRET);req.userId=p.userId;req.role=p.role;next()}catch{return res.status(401).json({message:"Invalid or expired token"})}}
export function requireRole(...roles){return (req,res,next)=>roles.includes(req.role)?next():res.status(403).json({message:"Insufficient permissions"})}
