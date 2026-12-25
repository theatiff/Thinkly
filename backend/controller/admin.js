import bcrypt from 'bcrypt';
import { check, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';

import UserModel from "../models/userSchema.js"

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ status: false, message: "All fields are required" });
        }

        const existingUser = await UserModel.findOne({ email });
        if (!existingUser || existingUser.role !== "user") {
            return res.status(401).json({ status: false, message: "Invalid Email or User does not exist" });
        }

        const isMatch = await bcrypt.compare(password, existingUser.password);
        if (!isMatch) {
            return res.status(401).json({ status: false, message: "Wrong Password" });
        }

        const token = jwt.sign({ userId: existingUser._id }, process.env.JWT_SECRET_KEY, { expiresIn: process.env.TOKEN_EXPIRES || '1h' });
        const expires = new Date(Date.now() + (parseInt(process.env.COOKIE_EXPIRES)) * 24 * 60 * 60 * 1000);
        res.cookie(process.env.COOKIE_KEY, token, {
            httpOnly: false,
            secure: true,
            sameSite: 'none',
            expires
        }).status(200).json({ status: true, message: "Login Successful" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ status: false, message: "Internal Server Error" });
    }
}

const getUserData = async (req, res) => {
    try {
        res.status(200).json({ status: true, message: "Data Fetched Successfully", user: req.user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: false, message: "Internal Server Error" });
    }
}

const logOut = async (req, res) => {
    try {
        res.clearCookie(process.env.COOKIE_KEY, {
            httpOnly: false,
            secure: true,
            sameSite: 'none'
        });

        res.status(200).json({ status: true, message: "Logout Successful" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ status: false, message: "Internal Server Error" });
    }

}

const userList = async (req, res) => {
    try {
        const users = await UserModel.find({}).select("-password");
        res.status(200).json({ status: true, message: "Data Fetched Successfully", users });

    } catch (error) {
        console.error(error);
        res.status(500).json({ status: false, message: "Internal Server Error" });
    }
}

const getLastMonthNewUsersCount = async (req, res) => {
    try {
        const now = new Date();
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(now.getMonth() - 1);
        const users = await UserModel.find({ createdAt: { $gte: oneMonthAgo, $lte: now } }, "createdAt");
        const byDay = {};
        users.forEach((u) => {
            const day = u.createdAt.toISOString().split("T")[0];
            byDay[day] = (byDay[day] || 0) + 1;
        });
        const userCount = Object.keys(byDay).sort().map((day) => ({ _id: day, date: day, count: byDay[day] }));
        res.status(200).json({ status: true, message: "Data Fetched Successfully", userCount });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: false, message: "Internal Server Error" });
    }
}

const getRoleBasedUserCount = async (req, res) => {
    try {
        const users = await UserModel.find({}, "role");
        const byRole = {};
        users.forEach((u) => { byRole[u.role] = (byRole[u.role] || 0) + 1; });
        const roleCounts = Object.entries(byRole).map(([role, count]) => ({ role, count }));
        res.status(200).json({ status: true, message: "Data Fetched Successfully", roleCounts });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: false, message: "Internal Server Error" });
    }
}

export { login, getUserData, logOut, userList, getLastMonthNewUsersCount, getRoleBasedUserCount }