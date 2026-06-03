import { Router } from "express";
import { login, register } from "./auth.service.js";
import { successResponse } from "../../common/responce/success.responce.js";
const router = Router();
router.post("/register", async (req, res) => {
  const addedUser = await register(req.body);
  successResponse({
    res,
    status: 201,
    message: "User created successfully",
    data: addedUser,
  });
});
router.post("/login", async (req, res) => {
  const logedUser = await login(req.body);
  successResponse({
    res,
    status: 200,
    message: "Login successful",
    data: logedUser,
  });
});
export default router;
