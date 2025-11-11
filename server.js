require('dotenv').config();
const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();

// Sử dụng thư mục 'public' để phục vụ các tệp HTML
app.use(express.static(path.join(__dirname, 'public')));

// Middleware để xử lý JSON
app.use(express.json());

// Endpoint để xử lý thanh toán
app.post('/process-payment', async (req, res) => {
    const { amount, order_id } = req.body;

    const data = {
        store_id: process.env.MONERIS_MERCHANT_ID,
        api_token: process.env.MONERIS_API_KEY,
        amount: amount,
        pan: '4242424242424242',
        expdate: '2024-09',
        crypt_type: '7',
        order_id: order_id,
        cust_id: 'CUS123456'
    };

    try {
        const response = await axios.post(process.env.MONERIS_API_URL, data);
        console.log(response)
        if (response.data.response_code === '1') {
            res.json({ success: true });
        } else {
            res.json({ success: false, error: response.data.message });
        }
    } catch (error) {
        res.json({ success: false, error: 'Lỗi kết nối đến Moneris' });
    }
});

// Server lắng nghe tại cổng 3000
app.listen(3000, () => {
    console.log('Server đang chạy tại http://localhost:3000');
});
