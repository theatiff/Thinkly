import express from 'express';
import SubscriberModel from '../models/subscriberSchema.js';

const newsletter = express.Router();

newsletter.post("/", async (req, res) => {
    const email = String(req.body.email || "").trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
        return res.status(400).json({ status: false, message: "Enter a valid email" });
    }
    try {
        await SubscriberModel.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
        res.status(200).json({ status: true, message: "Subscribed Successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: false, message: "Internal Server Error" });
    }
});

export default newsletter;
