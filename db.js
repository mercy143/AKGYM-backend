// db.js
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("ak_gym", "postgres", "Mercy@143", {
  host: "localhost",
  dialect: "postgres",
});

sequelize
  .authenticate()
  .then(() => console.log("PostgreSQL connected successfully"))
  .catch((err) => console.error("Unable to connect:", err));

module.exports = sequelize;
