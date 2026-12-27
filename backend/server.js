const Campaign = require("./models/Campaign");

const authRoutes = require("./routes/auth");

const authMiddleware = require("./middleware/authMiddleware");

const express = require("express");

const cors = require("cors");

require("dotenv").config();

const mongoose = require("mongoose");

const aiRoutes = require("./routes/ai");

const app = express();

app.use(express.json());

app.use(cors({
    origin: ["http://localhost:5173", process.env.FRONTEND_URL],
  }),
);

app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);

app.get("/", (req, res) => {
  res.send("Marketing Campaign Builder Backend is running!");
});

app.post("/sam", authMiddleware, (req, res, next) => {
  const {
    businessName,
    productName,
    industry,
    marketingGoals,
    targetGeography,
    idealCustomers,
  } = req.body;

  const requiredFields = {
    businessName,
    productName,
    industry,
    marketingGoals,
    targetGeography,
    idealCustomers,
  };

  for (const [field, value] of Object.entries(requiredFields)) {
    if (typeof value !== "string" || !value.trim()) {
      return res.status(400).json({
        message: `${field} is required!`,
      });
    }
  }

  Campaign.create({
    userId: req.user.userId,
    businessName: businessName.trim(),
    productName: productName.trim(),
    industry: industry.trim(),
    marketingGoals: marketingGoals.trim(),
    targetGeography: targetGeography.trim(),
    idealCustomers: idealCustomers.trim(),
  })
    .then((campaign) => {
      res.status(201).json({
        message: "Business registered successfully!",
        campaign: campaign,
      });
    })
    .catch((error) => {
      next(error);
    });
});

app.get("/campaigns", authMiddleware, (req, res, next) => {
  Campaign.find({ userId: req.user.userId })
    .then((campaigns) => {
      res.json(campaigns);
    })
    .catch((error) => {
      next(error);
    });
});

app.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Profile accessed successfully!",
    user: req.user,
  });
});

app.delete("/campaigns/:id", authMiddleware, (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      message: "Invalid campaign ID!",
    });
  }

  Campaign.findOneAndDelete({
    _id: req.params.id,
    userId: req.user.userId,
  })
    .then((campaign) => {
      if (!campaign) {
        return res.status(404).send("Campaign not found");
      }

      res.json({
        message: "Campaign deleted successfully!",
        campaign: campaign,
      });
    })
    .catch((error) => {
      next(error);
    });
});

app.put("/campaigns/:id", authMiddleware, (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      message: "Invalid campaign ID!",
    });
  }

  const {
    businessName,
    productName,
    industry,
    marketingGoals,
    targetGeography,
    idealCustomers,
  } = req.body;

  const requiredFields = {
    businessName,
    productName,
    industry,
    marketingGoals,
    targetGeography,
    idealCustomers,
  };

  for (const [field, value] of Object.entries(requiredFields)) {
    if (typeof value !== "string" || !value.trim()) {
      return res.status(400).json({
        message: `${field} is required!`,
      });
    }
  }

  const updatedData = {
    businessName: businessName.trim(),
    productName: productName.trim(),
    industry: industry.trim(),
    marketingGoals: marketingGoals.trim(),
    targetGeography: targetGeography.trim(),
    idealCustomers: idealCustomers.trim(),
  };

  Campaign.findOneAndUpdate(
    {
      _id: req.params.id,
      userId: req.user.userId,
    },
    updatedData,
    { new: true, runValidators: true },
  )
    .then((campaign) => {
      if (!campaign) {
        return res.status(404).json({
          message: "Campaign not found",
        });
      }

      res.json({
        message: "Business details updated successfully!",
        campaign: campaign,
      });
    })
    .catch((error) => {
      next(error);
    });
});

app.use((err, req, res, next) => {
  console.log("Error:", err.message);

  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: err.message,
    });
  }

  res.status(500).json({
    message: "Something went wrong on the server!",
  });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });
