import mongoose from "mongoose";

const catalogSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["coffee", "tea", "vending", "healthy"],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Catalog", catalogSchema);
