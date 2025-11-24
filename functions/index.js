// const { onRequest } = require("firebase-functions/https");
// const logger = require("firebase-functions/logger");
// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");
// dotenv.config();
// const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
// const app = express();
// app.use(cors({ origin: true }));
// app.use(express.json());
// app.get("/", (req, res) => {
//   res.status(200).json({
//     message: "Success",
//   });
// });
// app.post("/payment/create", async (req, res) => {
//   const total = parseInt(req.query.total);
//   if (total > 0) {
//     const paymentIntent = await stripe.paymentIntents.create({
//       amount: total,
//       currency: "usd",
//     });
//     res.status(201).json({
//       clientSecrete: paymentIntent.client_secret,
//     });
//   } else {
//     res.status(403).json({
//       message: "Total must be greater than 0",
//     });
//   }
// });
// exports.api = onRequest(app);






const { onRequest } = require("firebase-functions/https");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

const app = express();
app.use(cors({ origin: true }));
app.use(express.json()); // Allows reading req.body

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Success",
    });
});

app.post("/payment/create", async (req, res) => {
    const total = parseInt(req.body.total || req.query.total); 

    if (total > 0) {
        try {
            const paymentIntent = await stripe.paymentIntents.create({
                amount: total, 
                currency: "usd",
            });
            
            res.status(201).json({
                clientSecrete: paymentIntent.client_secret,
                paymentIntentId: paymentIntent.id,
                amount: paymentIntent.amount
            });
        } catch (error) {
            // Handle Stripe API errors
            console.error("Stripe API Error:", error);
            res.status(500).json({ message: "Stripe error: " + error.message });
        }
    } else {
        res.status(400).json({ // Use 400 Bad Request for invalid data
            message: "Total must be greater than 0",
        });
    }
});

exports.api = onRequest(app);