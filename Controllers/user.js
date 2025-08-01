const User = require('../Models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const cookieOptions = {
    httpOnly: true,
    secure: false, // Set to true in production
    sameSite: 'Lax'

};

exports.signUp = async (req, res) => {
    try {
        const { channelName, userName, about, profilePic, password } = req.body;
        const isExist = await User.findOne({ userName });
        if (isExist) {
            return res.status(400).json({ error: "Username Already Exists" });
        }

        let encryptedPass = await bcrypt.hash(password, 10);
        const user = new User({ channelName, userName, about, profilePic, password: encryptedPass })
        await user.save()
        res.status(201).json({ message: 'User registered successfully', success: "yes" });

    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
}

exports.signIn = async (req, res) => {
    try {
        const { userName, password } = req.body;
        const user = await User.findOne({ userName });
        if (user && await bcrypt.compare(password, user.password)) {
            const token = jwt.sign({ userId: user._id}, 'my_secret_key');
            res.cookie('token', token, cookieOptions);
            return res.json({ message: 'Logged in successfully', success: "true", token , user});
        } else {
            return res.status(400).json({ error: 'Invalid credentials' });
        }
    } catch (errorMsg) {
        res.status(500).json({ error: 'Server error' });
    }
}

exports.logout = async (req, res) => {
    res.clearCookie('token', cookieOptions).json({ message: 'Logged out successfully' });
}

exports.getUser = async (req, res) => {
    try {

         let {userId} = req.params;
         const user = await User.findById(userId);
        if (user) {
            return res.json({ success: "true", user});
        } else {
            return res.status(400).json({ error: 'Invalid credentials' });
        }
    } catch (errorMsg) {
        res.status(500).json({ error: 'Server error' });
    }
}
