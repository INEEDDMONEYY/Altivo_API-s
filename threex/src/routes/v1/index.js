import express from "express";

import authRoutes from "./auth.routes.js";
import userRoutes from "./user.routes.js";
import organizationRoutes from "./organization.routes.js";
import invitationRoutes from "./invitation.routes.js";
import apiKeyRoutes from "./apiKey.routes.js";

const router = express.Router();

/**
 * =========================
 * V1 API ROUTES AGGREGATOR
 * =========================
 *
 * All version 1 routes are mounted here.
 * This keeps express.js clean and scalable.
 */

// AUTH
router.use("/auth", authRoutes);

// USERS
router.use("/users", userRoutes);

// ORGANIZATIONS
router.use("/organizations", organizationRoutes);

// INVITATIONS
router.use("/invitations", invitationRoutes);

// API KEYS
router.use("/api-keys", apiKeyRoutes);

export default router;