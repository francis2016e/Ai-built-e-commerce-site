const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');


const app = express();
const PORT =  5000;


// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/ecommerce', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));  

app.get('/', (req, res) => {
  res.send('Welcome to the E-commerce Backend API');
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});