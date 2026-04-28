import {Ratelimit} from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import dotenv from "dotenv";

dotenv.config();

const ratelimit = new Ratelimit({
    redis: Redis.fromEnv(), 
    limiter: Ratelimit.slidingWindow(3, "10 s"),// 3 requests per 10 seconds 

})
export default ratelimit;