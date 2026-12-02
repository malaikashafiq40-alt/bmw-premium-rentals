const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");

const Booking = require("./models/Booking");
const Admin = require("./models/Admin");
const verifyAdmin = require("./middleware/auth");

dotenv.config();

const app = express();
app.set("trust proxy", 1);
// Connect to MongoDB before handling API requests
let databaseReady;

async function prepareDatabase() {
  if (!databaseReady) {
    databaseReady = (async () => {
      await mongoose.connect(process.env.MONGODB_URI);

      if (
        !process.env.ADMIN_USERNAME ||
        !process.env.ADMIN_PASSWORD ||
        !process.env.JWT_SECRET
      ) {
        throw new Error("Admin environment variables are missing.");
      }

      const existingAdmin = await Admin.findOne({
        username: process.env.ADMIN_USERNAME,
      });

      if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash(
          process.env.ADMIN_PASSWORD,
          12,
        );

        await Admin.create({
          username: process.env.ADMIN_USERNAME,
          password: hashedPassword,
        });
      }
    })().catch((error) => {
      databaseReady = null;
      throw error;
    });
  }

  return databaseReady;
}

app.use(async (req, res, next) => {
  try {
    await prepareDatabase();
    next();
  } catch (error) {
    console.error("Database connection error:", error.message);
    res.status(500).json({ message: "Database connection failed." });
  }
});
const PORT = process.env.PORT || 5000;

console.log("Backend folder:", process.cwd());

// Security middleware
app.use(helmet());

app.use((req, res, next) => {
  res.header(
    "Access-Control-Allow-Origin",
    process.env.CLIENT_URL || "http://localhost:5173",
  );
  res.header("Access-Control-Allow-Credentials", "true");
  res.header(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  );
  res.header("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

// Parse incoming JSON data
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

// Limit repeated requests
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: "Too many requests. Please try again later.",
});

app.use(limiter);

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "BMW Premium Rentals backend is running!",
  });
});

// Admin login route
app.post("/api/admin/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Please enter username and password.",
      });
    }

    const admin = await Admin.findOne({ username });

    if (!admin) {
      return res.status(401).json({
        message: "Invalid username or password.",
      });
    }

    const passwordMatch = await bcrypt.compare(password, admin.password);

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid username or password.",
      });
    }

    const token = jwt.sign({ adminId: admin._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("adminToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 60 * 60 * 1000,
    });

    res.json({
      message: "Admin login successful!",
    });
  } catch (error) {
    console.error("Admin login error:", error.message);

    res.status(500).json({
      message: "Unable to log in.",
    });
  }
});

// Admin logout route
app.post("/api/admin/logout", (req, res) => {
  res.clearCookie("adminToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
  });

  res.json({
    message: "Admin logged out successfully.",
  });
});

// Check whether admin is logged in
app.get("/api/admin/me", verifyAdmin, (req, res) => {
  res.json({
    authenticated: true,
    message: "Admin session is valid.",
  });
});

// Create a new customer booking
app.post("/api/bookings", async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      car,
      experience,
      pickupDate,
      returnDate,
      estimatedTotal,
    } = req.body;

    // Validate required booking details
    if (
      !name ||
      !email ||
      !phone ||
      !car ||
      !experience ||
      !pickupDate ||
      !returnDate ||
      estimatedTotal === undefined
    ) {
      return res.status(400).json({
        message: "Please provide all booking details.",
      });
    }

    // Validate rental experience
    if (!["Self-Drive", "With Driver"].includes(experience)) {
      return res.status(400).json({
        message: "Please select a valid rental experience.",
      });
    }

    // Validate dates
    if (new Date(returnDate) < new Date(pickupDate)) {
      return res.status(400).json({
        message: "Return date cannot be earlier than pickup date.",
      });
    }

    // Save booking in MongoDB
    const newBooking = await Booking.create({
      name,
      email,
      phone,
      car,
      experience,
      pickupDate,
      returnDate,
      estimatedTotal,
    });

    res.status(201).json({
      message: "Booking submitted successfully!",
      booking: newBooking,
    });
  } catch (error) {
    console.error("Booking error:", error.message);

    res.status(500).json({
      message: "Unable to submit booking.",
    });
  }
});

// Get all bookings (Admin only)
app.get("/api/admin/bookings", verifyAdmin, async (req, res) => {
  try {
    const bookings = await Booking.find().sort({
      createdAt: -1,
    });

    res.json({
      bookings,
    });
  } catch (error) {
    console.error("Fetch bookings error:", error.message);

    res.status(500).json({
      message: "Unable to fetch bookings.",
    });
  }
});

// Update booking status (Admin only)
app.patch("/api/admin/bookings/:id/status", verifyAdmin, async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Confirmed", "Cancelled"].includes(status)) {
      return res.status(400).json({
        message: "Invalid booking status.",
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true },
    );

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found.",
      });
    }

    res.json({
      message: "Booking status updated successfully!",
      booking,
    });
  } catch (error) {
    console.error("Update booking error:", error.message);

    res.status(500).json({
      message: "Unable to update booking status.",
    });
  }
});

module.exports = app;

// Allow local development
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}
