import { Model } from "sequelize";
import bcrypt from "bcrypt";
import serverConfig from "../config/server-config.js";

export default (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      this.belongsToMany(models.Role, {
        through: "User_Roles",
        as: "role",
      });
    }
  }

  User.init(
    {
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          len: [3, 50],
        },
      },
    },
    {
      sequelize,
      modelName: "User",
    }
  );

  // Hook: runs before user creation
  User.beforeCreate(function encrypt(user) {
    const encryptedPassword = bcrypt.hashSync(
      user.password,
      +serverConfig.SALT_ROUNDS
    );
    user.password = encryptedPassword;
  });

  return User;
};