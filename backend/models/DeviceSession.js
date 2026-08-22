import mongoose from "mongoose";

const deviceSessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  deviceName: { type: String, required: true, trim: true, maxlength: 120 },
  platform: { type: String, default: "web", maxlength: 40 },
  sessionHash: { type: String, required: true, unique: true, index: true },
  lastSeenAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, required: true, index: true },
  revokedAt: { type: Date, default: null }
}, { timestamps: true });

deviceSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
export default mongoose.model("DeviceSession", deviceSessionSchema);
