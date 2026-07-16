import User from "../models/User.js";

/**
 * Create a new user
 */
export const createUser = async (data) => {
  return User.create(data);
};

/**
 * Find user by email (used heavily in auth)
 */
export const findUserByEmail = async (email) => {
  return User.findOne({ email }).select("+password");
};

/**
 * Find user by ID
 */
export const findUserById = async (id) => {
  return User.findById(id);
};

/**
 * Update user by ID
 */
export const updateUserById = async (id, update) => {
  return User.findByIdAndUpdate(id, update, {
    new: true,
    runValidators: true,
  });
};

/**
 * Delete user (soft delete recommended later, but hard delete here for base layer)
 */
export const deleteUserById = async (id) => {
  return User.findByIdAndDelete(id);
};

/**
 * Add organization membership to user
 */
export const addUserOrganization = async (userId, organizationData) => {
  return User.findByIdAndUpdate(
    userId,
    {
      $push: {
        organizations: organizationData,
      },
    },
    { new: true }
  );
};

/**
 * Remove organization membership from user
 */
export const removeUserOrganization = async (userId, organizationId) => {
  return User.findByIdAndUpdate(
    userId,
    {
      $pull: {
        organizations: { organizationId },
      },
    },
    { new: true }
  );
};

/**
 * Increment failed login attempts
 */
export const incrementFailedLogins = async (userId) => {
  return User.findByIdAndUpdate(
    userId,
    {
      $inc: { failedLoginAttempts: 1 },
    },
    { new: true }
  );
};

/**
 * Reset failed login attempts
 */
export const resetFailedLogins = async (userId) => {
  return User.findByIdAndUpdate(
    userId,
    {
      $set: { failedLoginAttempts: 0, lockedUntil: null },
    },
    { new: true }
  );
};

/**
 * Lock user account temporarily
 */
export const lockUserAccount = async (userId, unlockTime) => {
  return User.findByIdAndUpdate(
    userId,
    {
      $set: { lockedUntil: unlockTime },
    },
    { new: true }
  );
};

/**
 * Update last login timestamp
 */
export const updateLastLogin = async (userId) => {
  return User.findByIdAndUpdate(
    userId,
    {
      $set: { lastLoginAt: new Date() },
    },
    { new: true }
  );
};

export default {
  createUser,
  findUserByEmail,
  findUserById,
  updateUserById,
  deleteUserById,
  addUserOrganization,
  removeUserOrganization,
  incrementFailedLogins,
  resetFailedLogins,
  lockUserAccount,
  updateLastLogin,
};