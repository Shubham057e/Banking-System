const { Router } = require("express");
const transactionRoutes = Router();
const authmiddleware = require("../middleware/authmiddleware.js")
const transactionController = require("../controllers/transactionController.js")

// POST/ API/ TRANSACTIONS/
// CREATE A NEW TRANSACTION

transactionRoutes.post("/", authmiddleware.AuthMiddleware,transactionController.createTransaction);

//POST /api/transaction/system/initial-funds
//Create initial funds transaction from system user
transactionRoutes.post("/system/initial-funds",authmiddleware.AuthsystemuserMiddleware , transactionController.createInitialFundsTransaction)

module.exports = transactionRoutes;