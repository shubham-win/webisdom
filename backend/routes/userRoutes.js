const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const notificationController = require('../controllers/notificationController'); 

router.get('/', userController.getUsers);
router.get('/:id', userController.getUser);
router.post('/', userController.createUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);
router.post('/notifications', notificationController.sendNotification); 

module.exports = router;