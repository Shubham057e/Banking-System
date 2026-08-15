const express = require("express");
const authMiddleware = require("../middleware/authmiddleware.js");
const createAccountController = require("../controllers/accountController.js")

const router = express.Router();

// POST/ api/ account/
// create a new account
//protected route
router.post("/", authMiddleware.AuthMiddleware , createAccountController.createAccount )


/**
 * - GET /api/accounts/
 * - Get all accounts of the logged-in user
 * - Protected Route
 */
router.get("/", authMiddleware.AuthMiddleware, createAccountController.getUserAccountsController)

/**
 * - GET /api/accounts/balance/:accountId
 */
router.get("/balance/:accountId", authMiddleware.AuthMiddleware, createAccountController.getAccountBalanceController)

module.exports = router;