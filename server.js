const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const sequelize = require("./db");
const User = require("./model/User");

const app = express();
app.use(cors());
app.use(bodyParser.json());

sequelize.sync({ alter: true }); // sync models to database

// POST registration
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, phone, plan, billing } = req.body;
    const user = await User.create({ name, email, phone, plan, billing });
    res.status(201).json({ message: "User registered successfully", user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
