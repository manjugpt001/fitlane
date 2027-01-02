const validateAdmin = require('../validators/adminValidator')
const express = require('express');
const bcrypt = require('bcryptjs');


const router = express.Router();
const Admin = require('../models/admins')

router.post('/register', validateAdmin, async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const existingAdmin = await Admin.findOne({ email });

        if (existingAdmin) {
            return res.status(409).json({
                message: "Admin already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newAdmin = await Admin.create({
            name,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            message: "Admin registered successfully",
            adminId: newAdmin._id
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({
            message: "email and password are required"
        })
    }

    const admin = await Admin.findOne({ email })

    if (!admin) {
        return res.status(401).json({
            message: 'Invalid email or password'
        })
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password)

    if (!isPasswordValid) {
        return res.status(401).json({
            message: 'Invalid email or password'
        })
    }

    return res.status(200).json({
        message: 'Login Successfully'
    })


})

module.exports = router;