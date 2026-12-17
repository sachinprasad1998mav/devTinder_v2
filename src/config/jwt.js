const JWT_SECRET =
  process.env.JWT_SECRET || "dev-tinder-jwt-secret-change-in-production";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1d";
const COOKIE_MAX_AGE_MS = 24 * 60 * 60 * 1000;

/**
 * Returns consistent cookie options for authToken across login, signup, and logout.
 */
const getCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: COOKIE_MAX_AGE_MS,
});

module.exports = {
  JWT_SECRET,
  JWT_EXPIRES_IN,
  getCookieOptions,
};
