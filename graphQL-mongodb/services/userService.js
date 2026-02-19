import { User } from "../models/usermodel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const userServices = {
  register: async (userData) => {
    console.log(userData);
    
    try {
      const exist = await User.findOne({ email: userData.email });
      if (exist) {
        throw new Error("user is already exists");
      }
      const hashPassword = await bcrypt.hash(userData.password, 10);
      const newUser = new User({
        username: userData.username,
        email: userData.email,
        password: hashPassword,
      });
      await newUser.save();
      return {
        message: "User Register successfully",
        user: newUser,
      };
    } catch (error) {
      console.log(error.message);
    }
  },
  login: async (userData) => {
    try {
      const exist = await User.findOne({ email: userData.email });
      if (!exist) {
        throw new Error("user not found");
      }
      const comparePassword = await bcrypt.compare(
        userData.password,
        exist.password,
      );
      if (!comparePassword) {
        throw new Error("password not matching!!");
      }
      const token = jwt.sign({ id: exist._id }, "siva", { expiresIn: "30d" });
      console.log("token-->",token);
      
      // const user =await
      return {
        message: "User login successfully",
        token,
        user: exist,
      };
    } catch (error) {
      console.log(error.message);
    }
  },
};
