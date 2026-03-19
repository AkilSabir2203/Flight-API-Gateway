import { StatusCodes } from "http-status-codes";

import { UserService } from "../services/index.js";
import { SuccessResponse, ErrorResponse } from "../utils/common/index.js";

/**
 * POST : /signup
 * req-body {email: 'user@email.com', password: '1234'}
 */
export async function signup(req, res) {
  try {
    const user = await UserService.create({
      email: req.body.email,
      password: req.body.password,
    });
    return res.status(StatusCodes.CREATED).json({ ...SuccessResponse, data: user });
  } catch (error) {
    console.log(error);
    return res.status(error.statusCode).json({ ...ErrorResponse, error });
  }
}

/**
 * POST : /signin
 */
export async function signin(req, res) {
  try {
    const user = await UserService.signin({
      email: req.body.email,
      password: req.body.password,
    });
    return res.status(StatusCodes.CREATED).json({ ...SuccessResponse, data: user });
  } catch (error) {
    console.log(error);
    return res.status(error.statusCode).json({ ...ErrorResponse, error });
  }
}

/**
 * POST : /role
 */
export async function addRoleToUser(req, res) {
  try {
    const user = await UserService.addRoletoUser({
      role: req.body.role,
      id: req.body.id,
    });
    return res.status(StatusCodes.CREATED).json({ ...SuccessResponse, data: user });
  } catch (error) {
    console.log(error);
    return res.status(error.statusCode).json({ ...ErrorResponse, error });
  }
}