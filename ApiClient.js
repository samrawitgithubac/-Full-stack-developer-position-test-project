// ApiClient.js

class ApiClient {
  // Mock API call: randomly succeeds or fails, fails on empty URL
  static async mockApiCall(url) {
    return new Promise((resolve, reject) => {
      if (!url || typeof url !== "string" || url.trim() === "") {
        reject(new Error("Invalid URL"));
        return;
      }

      setTimeout(() => {
        Math.random() < 0.5
          ? resolve({ data: `Success from ${url}` })
          : reject(new Error("API call failed"));
      }, 200);
    });
  }

  // Sleep helper
  static sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  // Async fetch with retries + edge case validation
  static async fetchWithRetry(url, maxRetries = 3) {
    if (!url || typeof url !== "string" || url.trim() === "") {
      throw new Error("Invalid URL");
    }

    if (typeof maxRetries !== "number" || maxRetries < 1) {
      throw new Error("Retry count must be at least 1");
    }

    let attempt = 0;

    while (attempt < maxRetries) {
      try {
        const result = await this.mockApiCall(url);
        return result; // success
      } catch (err) {
        attempt++;

        // if last attempt, throw
        if (attempt === maxRetries) throw err;

        // wait and retry
        await this.sleep(1000);
      }
    }
  }
}

// ================= SAMPLE USAGE =================

ApiClient.fetchWithRetry("", 3)
  .then((data) => console.log("Fetched:", data))
  .catch((err) => console.log("Error:", err.message));

ApiClient.fetchWithRetry("https://example.com/api", 0)
  .then((data) => console.log("Fetched:", data))
  .catch((err) => console.log("Error:", err.message));

ApiClient.fetchWithRetry("https://example.com/api", 3)
  .then((data) => console.log("Fetched:", data))
  .catch((err) => console.log("Error:", err.message));
