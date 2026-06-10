import {
  BadRequestException,
  NotFoundException,
} from "../../common/responce/error.js";
import { compareHash, generateHash } from "../../common/utils/hashes.js";
import { generateToken } from "../../common/utils/token.js";
import { userModel } from "../../database/model/user.model.js";

export const register = async (data) => {
  const { fullName, email, password } = data;
  if (!fullName || !email || !password) {
    return BadRequestException({
      message: "All fields are required",
    });
  }
  const isEmailValid = await userModel.findOne({ email });
  if (isEmailValid) {
    return conflictException({ message: "Email already exists" });
  }
  if (password.length < 8) {
    return BadRequestException({
      message: "Password can't be less than 8  characters",
    });
  }
  const hashedPassword = await generateHash(password);
  const addedUser = await userModel.insertOne({
    fullName,
    email,
    password: hashedPassword,
  });
  if (addedUser) {
    return addedUser;
  } else {
    return BadRequestException({ message: "Failed to add user" });
  }
};

export const login = async (data) => {
  const { email, password } = data;
  const getUser = await userModel.findOne({ email });
  if (!getUser) {
    return NotFoundException({ message: "User not found" });
  }
  const isValidPassword = await compareHash(password, getUser.password);
  if (isValidPassword) {
    const token = generateToken(getUser.id);
    if (token) {
      return token;
    } else {
      return BadRequestException({ message: "Failed to generate token" });
    }
  } else {
    return BadRequestException({ message: "Invalid password" });
  }
};
