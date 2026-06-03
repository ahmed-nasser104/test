import jwt from "jsonwebtoken";
import { UnauthorizedException } from "../responce/error.js";
import { env } from "../../config/env.sercvice.js";
export const auth = (req, res, next) => {
  try {
    const { token } = req.headers;
    const decoded = jwt.verify(token, env.tokenPassword);
    req.user = decoded;
    next();
  } catch (error) {
    return UnauthorizedException({ message: "Unauthorized" });
  }
};
