const Stripe = require("stripe");
const stripe = Stripe(process.env.SECRET_STRIPE_KEY);

const payment = async (req, res) => {
  const { products, user } = req.body;

  const line_items = products.map((item) => ({
    price_data: {
      currency: "usd",
      product_data: {
        name: item.title || item.productName, // in case you use productName
      },
      unit_amount: Math.round(item.price * 100), // Stripe needs amount in cents
    },
    quantity: item.quantity,
  }));

  try {
    const session = await stripe.checkout.sessions.create({ // ✅ FIXED: was `.cretae` (typo)
      payment_method_types: ["card"],
      mode: "payment",
      line_items,
      success_url: `${process.env.FRONTEND_URL}/success`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel`,
      metadata: {
        userID: user._id,
        userName: user.userName,
        address: user.address,
      },
    });

    res.json({ id: session.id }); // frontend will use this id to redirect
  } catch (err) {
    console.error("Stripe Error:", err.message);
    res.status(500).json({ error: "Something went wrong with payment setup" });
  }
};

module.exports = { payment };
