// 1️ Load .env file FIRST
require('dotenv').config();

// 2️  Import Dependencies
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const router = require('./Routes/router')
// 3️  MongoDB Connection String from .env
const connectionString = process.env.connectionString;

// 4️ Connect to MongoDB
mongoose.connect(connectionString, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log(" MongoDB connection established with server...");
    })
    .catch(err => {
        console.log(" MongoDB connection error: " + err);
    });


const recipeWorldServer = express();

recipeWorldServer.use(cors());
recipeWorldServer.use(express.json());
recipeWorldServer.use(router)



const PORT = process.env.PORT || 3000;

recipeWorldServer.listen(PORT, () => {
    console.log(`recipeWorldServer running on port ${PORT}`);
});


recipeWorldServer.get('/', (req, res) => {
    res.send("Welcome to recipeWorldServer");
});
