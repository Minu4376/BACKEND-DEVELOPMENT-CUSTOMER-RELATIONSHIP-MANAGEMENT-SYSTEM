const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const customerRoutes = require("./app/routes/customerRoutes");
const caseRoutes = require("./app/routes/caseRoute");

dotenv.config();

const app = express();
app.use(express.json());

// Database connection
connectDB();

// Routes
app.use("/", customerRoutes);
app.use("/", caseRoutes);

app.get("/", (req, res) => {
    res.send("CRM Backend Running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});



