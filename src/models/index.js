import path from "path";
import process from "process";
import Sequelize from "sequelize";
import { fileURLToPath } from "url";
import userFactory from "./user.js";
import roleFactory from "./role.js";
import userRoleFactory from "./user_role.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const basename = path.basename(__filename);
const env = process.env.NODE_ENV || "development";

// load config
import configFile from "../config/config.js";
const config = configFile[env];

const db = {};

let sequelize;
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    config
  );
}

// Load models synchronously so repositories can use them immediately.
db.User = userFactory(sequelize, Sequelize.DataTypes);
db.Role = roleFactory(sequelize, Sequelize.DataTypes);
db.User_Role = userRoleFactory(sequelize, Sequelize.DataTypes);

Object.keys(db).forEach((modelName) => {
  if (db[modelName]?.associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;
