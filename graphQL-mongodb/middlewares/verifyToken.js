import jwt from "jsonwebtoken";

export const verifyToken = (req) => {
  try {
    if (
      !req.headers.authorization ||
      !req.headers.authorization.startsWith("Bearer ")
    ) {
      return null;
    }
    const token = req.headers.authorization.split(" ")[1];
    if (!token) {
        return null
    }
    const decode = jwt.verify(token, "siva");
    // console.log("decode -token--->", decode);

    return decode;
  } catch (error) {
    console.log(error.message);
  }
};
