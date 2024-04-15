const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const cors = require('cors');
require('dotenv').config({ path: path.resolve(__dirname, './mongodb.env') });

const app = express();
const port = process.env.PORT || 3001; // Use the port from the environment variables if available, otherwise use 3001

app.use(express.json());
app.use(cors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB!'))
    .catch(err => console.error(err));

const userSchema = new mongoose.Schema({
    firstName: String,
    lastName: String,
    email: { type: String, unique: true },
    password: String,
    userType: String
});

const User = mongoose.model('User', userSchema);

const scoreSchema = new mongoose.Schema({
    email: { type: String, required: true },
    surveyId: { type: String, required: true },
    score: { type: Number, required: true }
});

const Score = mongoose.model('Score', scoreSchema);

// Registration Route
app.post('/signup', async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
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
            res.json({
                message: "Logged in successfully!",
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email  // Make sure to send the email to the frontend
            });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: "Server error during login" });
    }
});

// Submit Score Route
app.post('/submit-score', async (req, res) => {
    console.log("Received score submission for email:", req.body.email);  // Log the email being submitted
    try {
        const user = await User.findOne({ email: req.body.email });
        if (!user) {
            console.error('User not found with email:', req.body.email);
            return res.status(404).send({ message: "User not found" });
        }

        const score = new Score({
            email: req.body.email,
            surveyId: req.body.surveyId,
            score: req.body.score
        });
        await score.save();
        res.status(201).send({ message: "Score submitted successfully!" });
    } catch (error) {
        console.error('Error submitting score:', error);
        res.status(500).send({ message: "Error submitting score" });
    }
});

// Get Scores for a Survey
app.get('/top-scores/:surveyId', async (req, res) => {
    try {
        const topScores = await Score.aggregate([
            { $match: { surveyId: req.params.surveyId } },
            { $sort: { score: -1 } },
            { $limit: 10 },
            {
                $lookup: {
                    from: 'users', // the collection name in the database to perform the join with
                    localField: 'email', // the field from the 'scores' collection
                    foreignField: 'email', // the field from the 'users' collection to match on
                    as: 'userData' // the name of the new array field to add to the input documents
                }
            },
            { $unwind: '$userData' }, // if you're sure that every score has a corresponding user, you can use unwind
            {
                $project: {
                    score: 1,
                    firstName: '$userData.firstName',
                    lastName: '$userData.lastName',
                    email: 1
                }
            }
        ]);

        res.json(topScores);
    } catch (error) {
        console.error('Error retrieving top scores:', error);
        res.status(500).send({ message: "Error retrieving top scores" });
    }
});



// Serve static assets if in production or running locally for production build testing
if (process.env.NODE_ENV === 'production') { // `|| true` part is just for local testing
    // Set static folder
    app.use(express.static(path.join(__dirname, '..', 'build'))); // Go up one directory

    // Handle React routing, return all requests to React app
    app.get('*', function (req, res) {
        res.sendFile(path.join(__dirname, '..', 'build', 'index.html')); // Go up one directory
    });
}

app.get('/', (req, res) => {
    res.send('Server is running!');
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});