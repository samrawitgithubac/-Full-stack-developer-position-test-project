// ===============================
// RateLimiter Class
// ===============================

class RateLimiter {
  constructor(limit = 5, windowMs = 60000) {
    this.limit = limit; // Maximum requests allowed
    this.windowMs = windowMs; // Time window (ms)
    this.requests = {}; // Store timestamps: { userId: [timestamps] }
  }

  // Check if a user is allowed to perform an action
  isAllowed(userId) {
    if (!userId) throw new Error("Invalid user ID");

    const now = Date.now();

    // If first time seeing this user → initialize array
    if (!this.requests[userId]) {
      this.requests[userId] = [];
    }

    // Remove timestamps older than windowMs
    this.requests[userId] = this.requests[userId].filter(
      (ts) => now - ts < this.windowMs
    );

    // Allow request if under limit
    if (this.requests[userId].length < this.limit) {
      this.requests[userId].push(now);
      return true;
    }

    // Otherwise block request
    return false;
  }
}

// ===============================
// Example Usage (Testing)
// ===============================

const limiter = new RateLimiter(5, 60000); // 5 requests per minute
const user = "user123";

// Test 7 requests instantly
for (let i = 1; i <= 7; i++) {
  const allowed = limiter.isAllowed(user);
  console.log(`Request ${i}: ${allowed ? "Allowed 😊" : "Blocked 🚫"}`);
}

// After 61 seconds → window resets automatically
setTimeout(() => {
  const allowed = limiter.isAllowed(user);
  console.log(`After 61s: ${allowed ? "Allowed 😊" : "Blocked 🚫"}`);
}, 61000);
