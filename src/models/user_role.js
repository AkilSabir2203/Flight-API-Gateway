import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
  class User_Role extends Model {
    static associate(models) {
      // No direct associations needed (junction table handled by belongsToMany)
    }
  }

  User_Role.init(
    {
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      roleId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "User_Role",
    }
  );

  return User_Role;
};