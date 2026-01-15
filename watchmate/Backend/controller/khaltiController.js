const axios = require('axios');

const sandboxSecretKey = 'test_secret_key_dc74bfa3d8bd4fd2a18cfbb4a0a3d005'; // Replace with your test key

exports.initiateKhaltiPayment = async (req, res) => {
  try {
    const { total, user } = req.body;

    const response = await axios.post(
      'https://dev.khalti.com/api/v2/epayment/initiate/',
      {
        return_url: 'http://localhost:3000/payment/callback',
        website_url: 'http://localhost:3000',
        amount: total * 100, // Convert to paisa
        purchase_order_id: 'order_' + Date.now(),
        purchase_order_name: 'Cart Purchase',
        customer_info: {
          name: user.name,
          email: user.email,
          phone: user.phone
        }
      },
      {
        headers: {
          Authorization: `Key ${sandboxSecretKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    res.json(response.data); // { payment_url, pidx, ... }
  } catch (err) {
    console.error('Khalti Initiate Error:', err?.response?.data || err.message);
    res.status(500).json({ error: 'Failed to initiate Khalti payment' });
  }
};

exports.verifyKhaltiPayment = async (req, res) => {
  try {
    const { pidx } = req.body;

    const response = await axios.post(
      'https://dev.khalti.com/api/v2/epayment/lookup/',
      { pidx },
      {
        headers: {
          Authorization: `Key ${sandboxSecretKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    res.json(response.data);
  } catch (err) {
    console.error('Khalti Verify Error:', err?.response?.data || err.message);
    res.status(500).json({ error: 'Failed to verify Khalti payment' });
  }
};


