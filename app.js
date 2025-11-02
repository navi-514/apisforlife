const express = require('express');
const app = express();
const dotenv = require('dotenv');
const path = require('path');
const connectDatabase = require('./config/connectDatabase');
dotenv.config({ path: path.join(__dirname, 'config', 'config.env') });

const productRoutes = require('./routers/product');
const orderRoutes = require('./routers/order');

app.use(express.json());
app.use('/api/v1', productRoutes);
app.use('/api/v2', orderRoutes);
connectDatabase();

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT} on ${process.env.NODE_ENV} mode`);
});
