require('dotenv').config(); // load env variables
const express = require('express');
const connectDB = require('./config/db');
const userRoutes=require('./routes/user') 
const authRoutes=require('./routes/auth')
const strategyRoutes=require('./routes/Strategy')// your User schema
const cors=require('cors');
const app = express();
app.use(cors());
app.use(express.json());

// For URL-encoded payloads (optional, if sending form data)
app.use(express.urlencoded({ extended: true }));
const PORT = process.env.PORT ;
const MONGO_URI = process.env.MONGO_URI;
// Connect to MongoDB
connectDB(MONGO_URI);
// Test route (no new user creation)
app.use('/api/auth',authRoutes);
app.use('/api/user',userRoutes);
app.use('/api/strategy',strategyRoutes);
app.get('/', (req, res) => {
  res.send('Backend is running and connected to MongoDB!');
});
console.log(`MongoDB URI: ${MONGO_URI}`);
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
