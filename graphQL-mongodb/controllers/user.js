import { userServices } from "../services/userService.js";

export const userControllers = {
  registerController: async (_a) => {
    const { username, email, password } = _a;
    if (!username || !email || !password) {
      throw new Error("All fields are required ❌");
    }
    try {
      const user = await userServices.register({ username, email, password });
      return user;
    } catch (error) {
      console.log(error.message);
    }
  },
  loginController: async (_a) => {
    const { email, password } = _a;
    if ( !email || !password) {
      throw new Error("All fields are required ❌");
    }
    try {
      const user = await userServices.login({ email, password });
      return user;
    } catch (error) {
      console.log(error.message);
    }
  },
};
