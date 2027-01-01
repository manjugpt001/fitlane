require('dotenv').config();
const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');
const app = express();
const adminRoute = require('./routes/adminRoutes');

app.use(cors());
app.use(express.json());
app.use('/api/auth', adminRoute);
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully');
    })
    .catch((error) => {
        console.error('MongoDB Connection Error:', error.message);
    });

app.get('/', (req, res) => {
    res.json({
        name: 'priyaa',
        email: 'priya@gmail.com'
    })
});

app.listen(5001);

