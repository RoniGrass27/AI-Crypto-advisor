const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    contentType: {
      type: String,
      required: true,
      enum: ["news", "prices", "insight", "meme"],
    },
    contentId: {
      type: String,
      required: true,
    },
    vote: {
      type: String,
      required: true,
      enum: ["up", "down"],
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
feedbackSchema.index({ userId: 1, contentType: 1, contentId: 1 });

module.exports = mongoose.model("Feedback", feedbackSchema);

