const express = require("express");
const cors = require("cors");
const authController = require("./controllers/authController");

const app = express();

app.use(cors({
    origin: "*",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// Public routes
app.use("/api/auth", require("./routes/authRoutes"));

// Public read routes
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/search", require("./routes/searchRoutes"));

// Protected admin routes - require authentication and admin role
app.use("/api/admin/categories", 
    authController.authenticate, 
    authController.adminOnly, 
    require("./routes/categoryRoutes")
);
app.use("/api/admin/products", 
    authController.authenticate, 
    authController.adminOnly, 
    require("./routes/productRoutes")
);

app.use(require("./middleware/errorHandler"));

module.exports = app;