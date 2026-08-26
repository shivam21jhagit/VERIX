import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import credentialRoutes from "./routes/credentials.js";
import verificationRoutes from "./routes/verification.js";
import profileRoutes from "./routes/profile.js";
import organizationRoutes from "./routes/organizations.js";
import analyticsRoutes from "./routes/analytics.js";
import platformRoutes from "./routes/platform.js";
import auditRoutes from "./routes/audit.js";
import publicRoutes from "./routes/public.js";
import privacyRoutes from "./routes/privacy.js";
import didRoutes from "./routes/did.js";
import protocolRoutes from "./routes/protocols.js";
import productionRoutes from "./routes/production.js";
import securityRoutes from "./routes/security.js";
import growthRoutes from "./routes/growth.js";
import statusRoutes from "./routes/status.js";
import adminRoutes from "./routes/admin.js";
import requestId from "./middleware/requestId.js";

dotenv.config();
const app=express();
app.disable("x-powered-by");
app.use(requestId);
app.use(helmet());
app.use(cors({origin:process.env.CLIENT_URL?.split(",")||true,credentials:true}));
app.use(express.json({limit:"1mb"}));
app.use(express.urlencoded({extended:true}));
const limiter=rateLimit({windowMs:15*60*1000,max:120,standardHeaders:true});
app.use("/api",limiter);
app.get("/api/health",(req,res)=>res.json({status:"ok",service:"VERIX API",version:"17.0.0",requestId:req.requestId,timestamp:new Date().toISOString()}));
app.get("/api/ready",async(req,res)=>{const ready=Boolean(process.env.JWT_SECRET)&&Boolean(process.env.MONGODB_URI);res.status(ready?200:503).json({ready,requestId:req.requestId});});
app.use("/api/auth",authRoutes);
app.use("/api/credentials",credentialRoutes);
app.use("/api/verify",verificationRoutes);
app.use("/api/profile",profileRoutes);
app.use("/api/organizations",organizationRoutes);
app.use("/api/analytics",analyticsRoutes);
app.use("/api/platform",platformRoutes);
app.use("/api/audit",auditRoutes);
app.use("/api/public",publicRoutes);
app.use("/api/privacy",privacyRoutes);
app.use("/api/did",didRoutes);
app.use("/api/protocols",protocolRoutes);
app.use("/api/production",productionRoutes);
app.use("/api/security",securityRoutes);
app.use("/api/growth",growthRoutes);
app.use("/api/status",statusRoutes);
app.use("/api/admin",adminRoutes);
app.use((err,req,res,next)=>{console.error({requestId:req.requestId,error:err?.message});res.status(500).json({message:"Internal server error",requestId:req.requestId});});
const PORT=process.env.PORT||5000;
connectDB()
  .then(() =>
    app.listen(PORT, "0.0.0.0", () =>
      console.log(`VERIX API running on ${PORT}`)
    )
  )
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });