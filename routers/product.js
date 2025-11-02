const express = require('express');
const router = express.Router();
const { getAllProducts, getProductById } = require('../controller/productController');

// Route to get all products
router.get('/products', getAllProducts);

// Route to get product by ID
router.get('/products/:id', getProductById);

module.exports = router;
