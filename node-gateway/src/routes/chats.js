const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const authGuard = require('../middleware/authGuard');

router.get('/sidebar', authGuard, chatController.getSidebarTree);
router.post('/sync', authGuard, chatController.syncThread);
router.post('/resolve-reference', authGuard, chatController.resolveContextFetch);

module.exports = router;