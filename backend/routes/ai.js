const express = require("express");
const { GoogleGenAI } = require("@google/genai");
const authMiddleware = require("../middleware/authMiddleware");
const Campaign = require("../models/Campaign");

const router = express.Router();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

router.post("/audience-analysis", authMiddleware, async (req, res) => {
  try {
    const { campaignId } = req.body;

    if (!campaignId) {
      return res.status(400).json({
        message: "Campaign ID is required",
      });
    }

    const campaign = await Campaign.findOne({
      _id: campaignId,
      userId: req.user.userId,
    });

    if (!campaign) {
      return res.status(404).json({
        message: "Campaign not found",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Analyze the target audience for this business:

  Business Name: ${campaign.businessName}
  Product: ${campaign.productName}
  Industry: ${campaign.industry}
  Marketing Goals: ${campaign.marketingGoals}
  Target Geography: ${campaign.targetGeography}
  Ideal Customers: ${campaign.idealCustomers}

  Provide:
  1. Target audience overview
  2. Customer personas
  3. Demographic segments
  4. Behavioral insights
  5. Recommended marketing channels

  Give practical and clear suggestions.`,
    });

    res.status(200).json({
      success: true,
      message: "Audience analysis generated successfully",
      analysis: response.text,
    });
  } catch (error) {
    console.error("AI Analysis Error:", error.message);

    res.status(500).json({
      message: "Unable to generate audience analysis",
    });
  }
});

router.post("/campaign-generator", authMiddleware, async (req, res) => {
  try {
    const { campaignId } = req.body;

    if (!campaignId) {
      return res.status(400).json({
        message: "Campaign ID is required",
      });
    }

    const campaign = await Campaign.findOne({
      _id: campaignId,
      userId: req.user.userId,
    });

    if (!campaign) {
      return res.status(404).json({
        message: "Campaign not found",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Create a practical marketing campaign strategy for this business:

      Business Name: ${campaign.businessName}
      Product: ${campaign.productName}
      Industry: ${campaign.industry}
      Marketing Goals: ${campaign.marketingGoals}
      Target Geography: ${campaign.targetGeography}
      Ideal Customers: ${campaign.idealCustomers}

      Provide the following:

      1. Three campaign ideas with themes.
      2. Recommended marketing channels.
      3. Two social media advertisement copies.
      4. A step-by-step campaign strategy.
      5. Lead generation suggestions.
      6. A suitable call-to-action for customers.

      Keep the suggestions practical, clear and suitable for this business.`,
    });

    res.status(200).json({
      success: true,
      message: "Marketing campaign generated successfully",
      campaignStrategy: response.text,
    });
  } catch (error) {
    console.error("Campaign Generator Error:", error.message);

    res.status(500).json({
      message: "Unable to generate marketing campaign",
    });
  }
});

module.exports = router;
