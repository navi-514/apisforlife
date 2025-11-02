const mongoose = require('mongoose');

const connectDatabase = () => {
  mongoose
    .connect(process.env.DB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then((con) => {
      console.log('✅ Database connected successfully: ' + con.connection.host);
    })
    .catch((err) => {
      console.error('❌ Database connection failed: ' + err.message);
      process.exit(1); // Stop the server if DB fails
    });
};


// Connect to the database
module.exports = connectDatabase;
