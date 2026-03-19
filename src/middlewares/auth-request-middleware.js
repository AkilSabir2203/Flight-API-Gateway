import { StatusCodes } from "http-status-codes";

import { ErrorResponse } from "../utils/common/index.js";
import AppError from "../utils/errors/app-error.js";
import { UserService } from "../services/index.js";

export function validateAuthRequest(req, res, next) {
  if (!req.body.email) {
    ErrorResponse.message =
      "Something went wrong while authenticating user";
    ErrorResponse.error = new AppError(
      ["Email not found in the incoming request in the correct form"],
      StatusCodes.BAD_REQUEST
    );
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }

  if (!req.body.password) {
    ErrorResponse.message =
      "Something went wrong while authenticating user";
    ErrorResponse.error = new AppError(
      ["password not found in the incoming request in the correct form"],
      StatusCodes.BAD_REQUEST
    );
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }

  next();
}

export async function checkAuth(req, res, next) {
  try {
    const response = await UserService.isAuthenticated(
      req.headers["x-access-token"]
    );

    if (response) {
      req.user = response; // attach user id
      return next();
    }
  } catch (error) {
    return res.status(error.statusCode).json(error);
  }
}

export async function isAdmin(req, res, next) {
  const response = await UserService.isAdmin(req.user);

  if (!response) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ message: "User not authorized for this action" });
  }

  next();
}