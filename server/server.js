
const express = require("express");

const app = express();
const port = Number(process.env.PORT || 5001);

// Middleware: Parse JSON request body
app.use(express.json());

// Temporary members array
let members = [
    {
        id: 1,
        name: "Rahul",
        email: "rahul@gmail.com",
        membership: "Premium"
    }
];

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Fitlane Backend!");
});

// GET: Fetch all members
app.get("/api/members", (req, res) => {
    res.status(200).json({
        success: true,
        data: members
    });
});

// POST: Add a new member
app.post("/api/members", (req, res) => {
    const newMember = {
        id: Date.now(),
        ...req.body
    };

    members.push(newMember);

    res.status(201).json({
        success: true,
        message: "Member added successfully",
        data: newMember
    });
});

app.listen(port, "127.0.0.1", () => {
    console.log(`Fitlane server running on port ${port}`);
});
