const express = require('express');
const isAuth = require('../middleware/isAuth'); 
const userController = require('../controllers/usersCtrl');

const userRouter = express.Router();

userRouter.post('/register', userController.register);
userRouter.post('/login', userController.login);

userRouter.get('/profile', isAuth, userController.profile);

userRouter.put('/change-password', isAuth, userController.changeUserPassword);
userRouter.put('/update-profile', isAuth, userController.updateUserProfile);


module.exports = userRouter;
