const mongoose = require("mongoose");

const imageSchema = new mongoose.Schema(
  {
    originalName: {
      type: String,
      required: true,
    },
    filename: {
      type: String,
      required: true,
    },
    path: {
      type: String,
      required: true,
    },
    size: {
      type: Number,
      required: true,
    },
    mimeType: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "processing", "completed", "failed"],
      default: "pending",
    },
    result: {
      type: Object,
      default: {},
    },

    imageHash: {
    type: String,
    default: "",
    },


  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Image", imageSchema);