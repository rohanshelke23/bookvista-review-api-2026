import crypto from "node:crypto";

const users = new Map();

export function createUser({ username, password, fullName = "", email = "" }) {
  if (!username || !password) {
    throw new Error("Username and password are required.");
  }

  const normalizedUsername = normalizeUsername(username);

  if (users.has(normalizedUsername)) {
    throw new Error("Username already exists.");
  }

  const salt = crypto.randomBytes(16).toString("hex");
  const passwordHash = hashPassword(password, salt);

  const user = {
    username: normalizedUsername,
    fullName,
    email,
    salt,
    passwordHash,
    createdAt: new Date().toISOString()
  };

  users.set(normalizedUsername, user);

  return publicUser(user);
}

export function validateUser(username, password) {
  const user = users.get(normalizeUsername(username));

  if (!user || !password) {
    return null;
  }

  const attemptedHash = hashPassword(password, user.salt);
  const storedHash = Buffer.from(user.passwordHash, "hex");
  const attemptedHashBuffer = Buffer.from(attemptedHash, "hex");

  if (
    storedHash.length !== attemptedHashBuffer.length ||
    !crypto.timingSafeEqual(storedHash, attemptedHashBuffer)
  ) {
    return null;
  }

  return publicUser(user);
}

export function userExists(username) {
  return users.has(normalizeUsername(username));
}

export function resetUsersForTest() {
  users.clear();
}

function hashPassword(password, salt) {
  return crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
}

function normalizeUsername(username = "") {
  return username.toString().trim().toLowerCase();
}

function publicUser(user) {
  return {
    username: user.username,
    fullName: user.fullName,
    email: user.email,
    createdAt: user.createdAt
  };
}
