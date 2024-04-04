const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const cors = require('cors');
require('dotenv').config({ path: path.resolve(__dirname, './mongodb.env') });

const app = express();
const port = 3001; // Ensure this port does not conflict with your React app

app.use(express.json()); // Middleware to parse JSON bodies
app.use(cors({
    origin: 'http://localhost:3000'
}));

// MongoDB connection with Mongoose
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true, serverSelectionTimeoutMS: 10000 })
    .then(() => console.log('Connected to MongoDB!'))
    .catch(err => console.error(err));

// User Schema and Model
const userSchema = new mongoose.Schema({
    firstName: String,
    lastName: String,
    email: { type: String, unique: true },
    password: String,
    userType: String
});

const User = mongoose.model('User', userSchema);

// Registration Route
app.post('/signup', async (req, res) => {
    try {
        // Hash password
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        // Create and save the user
        const user = new User({
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email,
            password: hashedPassword,
            userType: req.body.userType
        });

        await user.save();
        res.status(201).send({ message: "User registered successfully!" });
    } catch (error) {
        console.error('Error registering the user:', error);
        res.status(500).send({ message: "Error registering the user" });
    }
});

// Login Route
app.post('/login', async (req, res) => {
    try {
        const user = await User.findOne({ email: req.body.email });
        if (user && await bcrypt.compare(req.body.password, user.password)) {
            // Make sure to send back the firstName in the response
            res.json({
                message: "Logged in successfully!",
                firstName: user.firstName
            });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: "Server error during login" });
    }
});

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});