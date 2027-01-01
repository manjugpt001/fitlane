
const validateAdmin = (req, res, next) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    if (!name?.trim()) {
        return res.status(400).json({
            message: "Name is required"
        });
    }

    if (!/^[A-Za-z ]+$/.test(name.trim())) {
        return res.status(400).json({
            message: "Name should contain only letters and spaces"
        })
    }

    if (!email.trim()) {
        return res.status(400).json({
            message: "Email is required"
        })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return res.status(400).json({
            message: "Please enter a valid email"
        })
    }

    if (!password || password.length < 8) {
        return res.status(400).json({
            message: "Password must be at least 8 characters"
        })
    }

    next();
};

module.exports = validateAdmin;
