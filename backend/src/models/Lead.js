import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: String,
    phone: String,
    email: String,
    status: {
      type: String,
      enum: ["new", "contacted", "converted", "lost"],
      default: "new"
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Lead", leadSchema);
