const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        name: 'priya',
        email: 'priya@gmail.com'
    })
    // res.send('server is running')
});

app.post('/api/auth/register', (req, res) => {
    console.log(req.body)
    res.json({ success: false })
})


app.listen(5001);

