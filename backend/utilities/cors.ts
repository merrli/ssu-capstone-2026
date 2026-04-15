// Centralized CORS header definitions so they can be attached to
// manual responses when the global middleware isn't applied (for example,
// during error handling in edge routes).

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://roommeet-ten.vercel.app",
  "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Credentials": "true",
};

export default corsHeaders;
