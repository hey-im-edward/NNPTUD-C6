var express = require('express');
var router = express.Router();
let inventoryController = require('../controllers/inventories');

// GET all inventories (with product details)
router.get('/', async function (req, res, next) {
  try {
    let result = await inventoryController.GetAllInventories();
    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({
      message: error.message
    });
  }
});

// GET inventory by ID (with product details)
router.get('/:id', async function (req, res, next) {
  try {
    let result = await inventoryController.GetInventoryById(req.params.id);
    if (result) {
      res.status(200).send(result);
    } else {
      res.status(404).send({
        message: "INVENTORY NOT FOUND"
      });
    }
  } catch (error) {
    res.status(500).send({
      message: error.message
    });
  }
});

// GET inventory by product ID
router.get('/product/:productId', async function (req, res, next) {
  try {
    let result = await inventoryController.GetInventoryByProductId(req.params.productId);
    if (result) {
      res.status(200).send(result);
    } else {
      res.status(404).send({
        message: "INVENTORY NOT FOUND FOR THIS PRODUCT"
      });
    }
  } catch (error) {
    res.status(500).send({
      message: error.message
    });
  }
});

// POST: Add stock
router.post('/add-stock', async function (req, res, next) {
  try {
    if (!req.body.product || !req.body.quantity) {
      return res.status(400).send({
        message: "Product ID and quantity are required"
      });
    }
    let result = await inventoryController.AddStock(req.body.product, req.body.quantity);
    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({
      message: error.message
    });
  }
});

// POST: Remove stock
router.post('/remove-stock', async function (req, res, next) {
  try {
    if (!req.body.product || !req.body.quantity) {
      return res.status(400).send({
        message: "Product ID and quantity are required"
      });
    }
    let result = await inventoryController.RemoveStock(req.body.product, req.body.quantity);
    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({
      message: error.message
    });
  }
});

// POST: Reservation (reduce stock, increase reserved)
router.post('/reservation', async function (req, res, next) {
  try {
    if (!req.body.product || !req.body.quantity) {
      return res.status(400).send({
        message: "Product ID and quantity are required"
      });
    }
    let result = await inventoryController.ReserveStock(req.body.product, req.body.quantity);
    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({
      message: error.message
    });
  }
});

// POST: Sold (reduce reserved, increase soldCount)
router.post('/sold', async function (req, res, next) {
  try {
    if (!req.body.product || !req.body.quantity) {
      return res.status(400).send({
        message: "Product ID and quantity are required"
      });
    }
    let result = await inventoryController.SoldItem(req.body.product, req.body.quantity);
    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({
      message: error.message
    });
  }
});

module.exports = router;
