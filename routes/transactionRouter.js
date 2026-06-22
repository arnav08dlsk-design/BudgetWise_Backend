const express = require('express');
const transactionController = require('../controllers/transactionCtrl');
const isAuth = require('../middleware/isAuth');

const transactionRouter = express.Router();

transactionRouter.post('/create', isAuth, transactionController.create);
transactionRouter.get('/lists', isAuth, transactionController.getFilteredTransactions);

module.exports = transactionRouter;
