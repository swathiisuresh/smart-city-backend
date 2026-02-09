const stripeGetter = () => require('stripe')(process.env.STRIPE_SECRET_KEY);const users = require('../models/User');

exports.createCheckoutSession = async (req, res) => {
    try {
        const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [{
                price_data: {
                    currency: 'usd',
                    product_data: { name: 'Premium Civic Alerts' },
                    unit_amount: 1200, 
                },
                quantity: 1,
            }],
            mode: 'payment',
            success_url: `http://localhost:5173/payment-success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `http://localhost:5173/citizen/dashboard`,
            metadata: {
                userId: req.user._id.toString() 
            }
        });
        res.status(200).json({ url: session.url });
    } catch (error) {
        console.error("Stripe Session Error:", error);
        res.status(500).json(error);
    }
};

exports.verifyPayment = async (req, res) => {
    const { sessionId } = req.body;
    try {
        const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
        const session = await stripe.checkout.sessions.retrieve(sessionId);
        
        if (session.payment_status === 'paid') {
            const userId = session.metadata.userId;
            await User.findByIdAndUpdate(userId, { isPremium: true });
            res.status(200).json({ message: "Upgrade successful" });
        } else {
            res.status(400).json({ message: "Payment not verified" });
        }
    } catch (error) {
        res.status(500).json("Verification failed");
    }
};