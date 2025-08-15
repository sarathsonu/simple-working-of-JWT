const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('Connected to MongoDB')
})
.catch((err) => console.log(err));

app.use('/auth', require('./routes/auth'));
app.use('/protected', require('./routes/protected'));

app.get('/', (req, res) => {res.send('Welcome to the JWT Authentication API') });

app.listen(5000, () => console.log('Server running on port 5000'));