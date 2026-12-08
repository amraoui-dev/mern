import ratelimit from "../config/redis.js";

const rateLimiter = async (req, res, next) => {
  try {
    const { success } = await ratelimit.limit("my-limit-key");
    if (!success)
      return res
        .status(429)
        .json({ msg: "Too many requests, try again later" });
    next();
  } catch (error) {
    console.log("Rate limit error, server side", error);

    next();
  }
};
export default rateLimiter;
