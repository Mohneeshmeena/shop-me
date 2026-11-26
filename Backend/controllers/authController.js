import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

export const register = async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'All fields required' });
    try {
        const exists = await User.findOne({ email });
        if (exists) return res.status(400).json({ message: 'User already exists' });
        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashed });
        res.status(201).json({
            user: { _id: user._id, name: user.name, email: user.email },
            token: generateToken(user._id)
        });
    } catch (err) { res.status(500).json({ message: err.message }); }
};

export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'User not found' });
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
        res.json({
            user: { _id: user._id, name: user.name, email: user.email },
            token: generateToken(user._id)
        });
    } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        res.json(user);
    } catch (err) { res.status(500).json({ message: err.message }); }
};

export const updateProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            if (req.body.password) user.password = await bcrypt.hash(req.body.password, 10);
            const updated = await user.save();
            res.json({ _id: updated._id, name: updated.name, email: updated.email });
        } else res.status(404).json({ message: 'User not found' });
    } catch (err) { res.status(500).json({ message: err.message }); }
};