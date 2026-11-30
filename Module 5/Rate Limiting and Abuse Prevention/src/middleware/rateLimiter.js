
'use strict';

// middleware/rateLimiter.js

const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  // Allow 5 attempts within 15 minutes
  windowMs: 15 * 60 * 1000,

  // Maximum 5 attempts per IP
  max: 5,

  // Count only failed requests
  skipSuccessfulRequests: true,

  // Enable standard rate limit headers
  standardHeaders: true,
  legacyHeaders: false,

  // Send 429 when the limit is exceeded
  handler: (req, res) => {
    const resetTime = req.rateLimit.resetTime;

    const retryAfter = resetTime
      ? Math.max(
          1,
          Math.ceil((resetTime.getTime() - Date.now()) / 1000)
        )
      : 900;

    res.setHeader('Retry-After', String(retryAfter));

    res.status(429).json({
      error: 'Too many requests, please try again later.'
    });
  }

  /*
   * Redis-backed store:
   * In a multi-instance deployment, we can use RedisStore
   * from rate-limit-redis instead of the default in-memory store.
   *
   * The in-memory store maintains separate counters for each
   * Node.js instance. Behind a load balancer, requests may reach
   * different instances, allowing users to exceed the intended limit.
   *
   * Redis provides one shared counter for all instances, ensuring
   * that the rate limit is applied consistently across the cluster.
   */
});

module.exports = authLimiter;
