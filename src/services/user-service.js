import { StatusCodes } from "http-status-codes";
import { UserRepository, RoleRepository } from "../repositories/index.js";
import AppError from "../utils/errors/app-error.js";
import { Auth, Enums } from "../utils/common/index.js";

const userRepo = new UserRepository();
const roleRepo = new RoleRepository();

export async function create(data) {
  try {
    const user = await userRepo.create(data);

    const role = await roleRepo.getRoleByName(
      Enums.USER_ROLES_ENUMS.CUSTOMER
    );

    await user.addRole(role); // await is safer here
    return user;
  } catch (error) {
    console.log(error.name);

    if (
      error.name === "SequelizeValidationError" ||
      error.name === "SequelizeUniqueConstraintError"
    ) {
      const explanation = error.errors.map((err) => err.message);
      throw new AppError(explanation, StatusCodes.BAD_REQUEST);
    }

    throw new AppError(
      "Cannot create a new user object",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

export async function signin(data) {
  try {
    const user = await userRepo.getUserByEmail(data.email);

    if (!user) {
      throw new AppError(
        "No user found for the given email",
        StatusCodes.NOT_FOUND
      );
    }

    const passwordMatch = Auth.checkPassword(
      data.password,
      user.password
    );

    if (!passwordMatch) {
      throw new AppError("Invalid password", StatusCodes.BAD_REQUEST);
    }

    const jwt = Auth.createToken({
      id: user.id,
      email: user.email,
    });

    return jwt;
  } catch (error) {
    if (error instanceof AppError) throw error;

    console.log(error);
    throw new AppError(
      "Something went wrong",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

export async function isAuthenticated(token) {
  try {
    if (!token) {
      throw new AppError("Missing JWT token", StatusCodes.BAD_REQUEST);
    }

    const response = Auth.verifyToken(token);

    const user = await userRepo.get(response.id);

    if (!user) {
      throw new AppError("No user found", StatusCodes.NOT_FOUND);
    }

    return user.id;
  } catch (error) {
    if (error instanceof AppError) throw error;

    if (error.name === "JsonWebTokenError") {
      throw new AppError("Invalid JWT token", StatusCodes.BAD_REQUEST);
    }

    if (error.name === "TokenExpiredError") {
      throw new AppError("JWT token expired", StatusCodes.BAD_REQUEST);
    }

    console.log(error);
    throw new AppError(
      "Something went wrong",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

export async function addRoletoUser(data) {
  try {
    const user = await userRepo.get(data.id);

    if (!user) {
      throw new AppError(
        "No user found for the given id",
        StatusCodes.NOT_FOUND
      );
    }

    const role = await roleRepo.getRoleByName(data.role);

    if (!role) {
      throw new AppError(
        "No role found for the given role name",
        StatusCodes.NOT_FOUND
      );
    }

    await user.addRole(role);
    return user;
  } catch (error) {
    if (error instanceof AppError) throw error;

    console.log(error);
    throw new AppError(
      "Something went wrong",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

export async function isAdmin(id) {
  try {
    const user = await userRepo.get(id);

    if (!user) {
      throw new AppError(
        "No user found for the given id",
        StatusCodes.NOT_FOUND
      );
    }

    const adminrole = await roleRepo.getRoleByName(
      Enums.USER_ROLES_ENUMS.ADMIN
    );

    if (!adminrole) {
      throw new AppError(
        "No role found for the given role",
        StatusCodes.NOT_FOUND
      );
    }

    return await user.hasRole(adminrole);
  } catch (error) {
    if (error instanceof AppError) throw error;

    console.log(error);
    throw new AppError(
      "Something went wrong",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}