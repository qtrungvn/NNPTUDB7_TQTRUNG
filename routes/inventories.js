const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventories');

router.get('/', inventoryController.getAllInventories);
router.get('/:id', inventoryController.getInventoryById);
router.post('/add-stock', inventoryController.addStock);
router.post('/remove-stock', inventoryController.removeStock);
router.post('/reservation', inventoryController.reservationStock);
router.post('/sold', inventoryController.soldStock);

module.exports = router;
