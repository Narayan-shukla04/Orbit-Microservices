import Redis from "ioredis";

const redis = process.env.REDIS_URL
  ? new Redis(process.env.REDIS_URL, { maxRetriesPerRequest: 1 })
  : process.env.REDIS_HOST
    ? new Redis({
        host: process.env.REDIS_HOST,
        port: process.env.REDIS_PORT || 6379,
        password: process.env.REDIS_PASS,
        maxRetriesPerRequest: 1,
      })
    : null;

redis?.on("error", (err) => {
  console.error("Redis Error:", err.message);
});

export default redis;
