import mongoose from "mongoose";

const contentItemSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["description", "text", "image", "subtitle"],
    },
    data: String,
  },
  { _id: false }
);

const methodSchema = new mongoose.Schema(
  {
    id: String,
    educationTabBtnName: String,
    icon: String,
    title: String,
    content: [contentItemSchema],
  },
  { _id: false }
);

const blogSchema = new mongoose.Schema(
  {
    methods: [methodSchema],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Blog", blogSchema);
