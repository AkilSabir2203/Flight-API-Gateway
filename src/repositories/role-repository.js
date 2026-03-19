import CrudRepository from "./crud-repository.js";
import { Role } from "../models/index.js";

class RoleRepository extends CrudRepository {
  constructor() {
    super(Role);
  }

  async getRoleByName(name) {
    const role = await Role.findOne({
      where: { name },
    });
    return role;
  }
}

export default RoleRepository;