import crypto from "crypto";
import express from "express";
import { requireAuth } from "../middleware/auth.js";
import DeviceSession from "../models/DeviceSession.js";
import User from "../models/User.js";

const router = express.Router();

function hash(value){ return crypto.createHash("sha256").update(value).digest("hex"); }

router.get("/sessions", requireAuth, async (req,res,next)=>{
  try{
    const sessions = await DeviceSession.find({ userId:req.userId, revokedAt:null }).sort({lastSeenAt:-1}).lean();
    res.json({sessions});
  }catch(e){next(e)}
});

router.post("/sessions/register", requireAuth, async (req,res,next)=>{
  try{
    const raw = crypto.randomBytes(32).toString("hex");
    const session = await DeviceSession.create({
      userId:req.userId,
      deviceName:String(req.body.deviceName||"VERIX device").slice(0,120),
      platform:String(req.body.platform||"web").slice(0,40),
      sessionHash:hash(raw),
      expiresAt:new Date(Date.now()+1000*60*60*24*30)
    });
    res.status(201).json({sessionId:session._id, deviceName:session.deviceName, platform:session.platform, expiresAt:session.expiresAt});
  }catch(e){next(e)}
});

router.delete("/sessions/:id", requireAuth, async (req,res,next)=>{
  try{
    await DeviceSession.updateOne({_id:req.params.id,userId:req.userId},{revokedAt:new Date()});
    res.json({revoked:true});
  }catch(e){next(e)}
});

router.get("/export", requireAuth, async (req,res,next)=>{
  try{
    const user = await User.findById(req.userId).select("-passwordHash").lean();
    if(!user) return res.status(404).json({message:"User not found"});
    res.setHeader("Content-Disposition",`attachment; filename="verix-account-export.json"`);
    res.type("application/json").send(JSON.stringify({exportedAt:new Date().toISOString(),version:"12.0",user},null,2));
  }catch(e){next(e)}
});

export default router;
