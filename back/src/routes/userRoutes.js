const express = require('express');
const UserController = require('../controllers/userController');

const router = express.Router();
const userController = new UserController();

function setUserRoutes(app) {
    router.post('/register', userController.register.bind(userController));
    router.post('/login', userController.login.bind(userController));
    router.get('/users', userController.getUsers.bind(userController));
    router.delete('/users/:id', userController.deleteUser.bind(userController));

    app.use('/api/users', router);
}

module.exports = setUserRoutes;