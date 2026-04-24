const express = require('express');

const userController = require('../controllers/userController');

const router = express.Router();

router.get('/status', userController.getStats);
router.get('/search', userController.searchUsers);
router.get("/", userController.getAllUsers);
router.get("/:id", userController.getUserById);
router.post("/", userController.createUser);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);

module.exports = router;

