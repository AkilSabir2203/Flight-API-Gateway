import CrudRepository from "./crud-repository.js";
import db from "../models/index.js";

class RoleRepository extends CrudRepository {
  constructor() {
    super(db.Role);
  }

  async getRoleByName(name) {
    const role = await this.model.findOne({
      where: { name },
    });
    return role;
  }
}

export default RoleRepository;