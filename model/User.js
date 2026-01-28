const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const User = sequelize.define("User", {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  phone: { type: DataTypes.STRING, allowNull: false },
  plan: { type: DataTypes.STRING, allowNull: false },
  billing: { type: DataTypes.STRING, allowNull: false },
});

module.exports = User;
