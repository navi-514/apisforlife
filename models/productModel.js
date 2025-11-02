const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    description: String,
    ratings:String,
    images: [String],
    category: String,
    stock: Number,
    reviews: String
});

const productModel = mongoose.model('Product', productSchema);

module.exports = productModel;