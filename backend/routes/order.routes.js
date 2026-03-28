const express = require('express');
const router = express.Router();
const { addOrderItems, getMyOrders, getOrders } = require('../controllers/order.controller');
const { protect, admin } = require('../middleware/auth.middleware');

router.route('/').post(protect, addOrderItems).get(protect, admin, getOrders);
router.route('/myorders').get(protect, getMyOrders);

module.exports = router;
