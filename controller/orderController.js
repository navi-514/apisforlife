const orderModel = require('../models/orderModel');
const productModel = require('../models/productModel');



exports.createOrder = async(req, res, next) => {
    const cartItems = req.body;
    const amount = cartItems.reduce((acc, item) => (acc + item.product.price * item.qty), 0)
    console.log(amount, ' AMOUNT');
    const status = 'Processing';
    
   const order = await orderModel.create({cartItems, amount, status});


   cartItems.forEach(async item =>{
    const product = await productModel.findById(item.product._id);
    product.stock = product.stock - item.qty;
    await product.save();
   })
  res.json({
    success: true,
    order
  });
};
