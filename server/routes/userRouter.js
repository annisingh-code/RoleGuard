const express = require("express");
const userModel = require("../Models/userModel");
var jwt = require('jsonwebtoken');
const authMiddleware = require("../middlewares/authMiddleware");
const allowRoles = require("../middlewares/roleMiddleware");

const userRouter = express.Router();

userRouter.post("/signUp", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ msg: "Please enter name, email, and password" });
        }
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            // 2. Use 409 Conflict for existing resources
            return res.status(409).json({ msg: "User already registered" });
        }

        const newUser = await userModel.create({ name, email, password });

        return res.status(201).json({
            msg: "SignUp successful", user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });
    }

    catch (error) {
        console.error("Request failed, try again later:", error);
        res.status(500).json({ msg: "Internal server error, please try again" });
    }
})


userRouter.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ msg: "Please enter email and password" })
        }
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ msg: "User not found" });
        }
        if (user) {
            const match = await bcrypt.compare(password, user.password)
            if (match) {
                const secret = process.env.SECRET_KEY
                const accessToken = jwt.sign({
                    id: user._id,
                    role: user.role
                }, secret, { expiresIn: '1h' });
                return res.status(200).json({ msg: "Login successful", user: { id: user._id, email: user.email }, accessToken });
            } else {
                return res.status(401).json({ msg: "Invalid credentials" });
            }
        }


    } catch (error) {
        console.error("Request failed try again later", error);
        res.status
    }
})


userRouter.get("/profile", authMiddleware, async (req, res) => {
    try {
        const user = await userModel.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({ msg: "User not found" });
        } return res.status(200).json({ user });
    } catch (error) {
        console.error("Request failed try again later", error);
        res.status(500).json({ msg: "Server error" });
    }
})


userRouter.get("/users", authMiddleware, allowRoles("admin"), async (req, res) => {
    try {
        const allUsers = await userModel.find().select("-password");
        return res.status(200).json({ msg: "List of all users", allUsers });
    } catch (error) {
        console.error("Request failed try again later", error);
        res.status(500).json({ msg: "Server error" });
    }
})