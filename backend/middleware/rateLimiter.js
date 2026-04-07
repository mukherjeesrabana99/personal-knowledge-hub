import ratelimit from "../config/ratelimit.js";

export const rateLimiter= async(req, res, next)=>{
    try{
        const identifier = "auth-key";
        const { success } = await ratelimit.limit(identifier);

        if (!success) {
        return res.status(500).json({ message: "Unable to process at this time" });
        }
        console.log("Rate limit check passed");
        next();
    }catch (error) {
        console.error("Error in rate limiter middleware:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}