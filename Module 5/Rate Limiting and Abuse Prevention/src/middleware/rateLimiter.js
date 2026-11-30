
'use strict';

// Import express-rate-limit
const rateLimit = require('express-rate-limit');

// Create rate limiter for authentication routes
const authLimiter = rateLimit({
  // 15 minutes time window
  windowMs: 15 * 60 * 1000,

  // Maximum 5 attempts per IP
  max: 5,

  // Only failed requests count
  skipSuccessfulRequests: true,

  // Enable standard rate limit headers
  standardHeaders: true,

  // Disable legacy headers
  legacyHeaders: false,

  // Redis explanation:
  // The default MemoryStore keeps counters separately
  // inside each server instance.
  // When multiple instances run behind a load balancer,
  // each instance has its own counter, allowing users
  // to exceed the intended limit.
  // A Redis-backed store (rate-limit-redis) replaces
  // MemoryStore with a shared counter across all instances,
  // ensuring the rate limit is enforced consistently.
});

// Export the middleware
module.exports = authLimiter;
