import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const User = sequelize.define("User", {
  name: {
    type: DataTypes.STRING(60),
    allowNull: false,
  },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },

  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  address: {
    type: DataTypes.STRING(400),
    allowNull: false,
  },

  role: {
    type: DataTypes.ENUM("ADMIN", "USER", "OWNER"),
    defaultValue: "USER",
  },

  refreshToken: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
});

export default User;