const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        name: 'priyaa',
        email: 'priya@gmail.com'
    })
});

app.post('/api/auth/register', (req, res) => {
    const { name, email } = req.body
    if (!name?.trim()) {
        return res.status(400).json({
            messsage: "Name is required"
        });
    }
    if (!email.trim()) {
        return res.status(400).json({
            messsage: "Email is required"
        })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return res.status(400).json({
            messsage: "Please enter a valid email"
        })
    }
    console.log(req.body)
    res.json({ success: true })
})


app.listen(5001);

