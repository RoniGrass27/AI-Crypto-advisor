const express = require("express");
const Feedback = require("../models/Feedback");
const auth = require("../middleware/auth");

const router = express.Router();

// Submit feedback (thumbs up/down) - protected route
router.post("/", auth, async (req, res) => {
  try {
    const { contentType, contentId, vote } = req.body;

    // Validation
    if (!contentType || !contentId || !vote) {
      return res.status(400).json({ error: "contentType, contentId, and vote are required" });
    }

    const validContentTypes = ["news", "prices", "insight", "meme"];
    if (!validContentTypes.includes(contentType)) {
      return res.status(400).json({ error: "Invalid contentType" });
    }

    const validVotes = ["up", "down"];
    if (!validVotes.includes(vote)) {
      return res.status(400).json({ error: "Vote must be 'up' or 'down'" });
    }

    // Check if feedback already exists for this content
    const existingFeedback = await Feedback.findOne({
      userId: req.user._id,
      contentType,
      contentId,
    });

    let feedback;

    if (existingFeedback) {
      // Update existing feedback
      existingFeedback.vote = vote;
      feedback = await existingFeedback.save();
    } else {
      // Create new feedback
      feedback = new Feedback({
        userId: req.user._id,
        contentType,
        contentId,
        vote,
      });
      await feedback.save();
    }

    res.json({
      message: "Feedback saved successfully",
      feedback: {
        id: feedback._id,
        contentType: feedback.contentType,
        contentId: feedback.contentId,
        vote: feedback.vote,
        timestamp: feedback.createdAt,
      },
    });
  } catch (error) {
    console.error("Feedback error:", error);
    res.status(500).json({ error: "Server error saving feedback" });
  }
});

// Get user's feedback history (optional - for analytics)
router.get("/", auth, async (req, res) => {
  try {
    const { contentType, limit = 50 } = req.query;

    const query = { userId: req.user._id };
    if (contentType) {
      query.contentType = contentType;
    }

    const feedback = await Feedback.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .select("-userId");

    res.json({
      count: feedback.length,
      feedback,
    });
  } catch (error) {
    console.error("Get feedback error:", error);
    res.status(500).json({ error: "Server error fetching feedback" });
  }
});

module.exports = router;

