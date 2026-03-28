import mongoose from "mongoose";

const auditSchema = new mongoose.Schema({
  taskId: mongoose.Schema.Types.ObjectId,
  action: String,
  fromStatus: String,
  toStatus: String,
  user: String,
  timestamp: { type: Date, default: Date.now },
});

export default mongoose.model("Audit", auditSchema);
