const express = require('express');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, './mongodb.env') });
const app = express();
const port = 3001; // Ensure this port does not conflict with your React app

app.use(express.json()); // Middleware to parse JSON bodies

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});


const { MongoClient } = require('mongodb');


// Replace 'your_connection_string' with your MongoDB connection string
const mongoConnectionString = process.env.MONGO_URI;

const client = new MongoClient(mongoConnectionString, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

async function connectToMongo() {
    try {
        await client.connect();
        console.log("Connected to MongoDB");
        // Proceed to use the client.db() method to interact with your database
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1);
    }
}

connectToMongo();

const cors = require('cors');
app.use(cors({
    origin: 'http://localhost:3000'
}));