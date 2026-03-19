import CrudRepository from "./crud-repository.js";
import db from "../models/index.js";

class UserRepository extends CrudRepository {
  constructor() {
    super(db.User);
  }

  async getUserByEmail(email) {
    const user = await this.model.findOne({
      where: { email },
    });
    return user;
  }
}

export default UserRepository;