require('dotenv').config();
const axios = require('axios');

const processPayment = async () => {
    const data = {
        store_id: process.env.MONERIS_MERCHANT_ID,  // Merchant ID từ Moneris
        api_token: process.env.MONERIS_API_KEY,    // API key từ Moneris
        amount: '100.00',                          // Số tiền thanh toán (ví dụ)
        pan: '4242424242424242',                   // Số thẻ tín dụng (demo)
        expdate: '2024-09',                        // Ngày hết hạn thẻ (MMYY)
        crypt_type: '7',                           // Loại mã hóa (7 cho e-commerce)
        order_id: 'ORD123456',                     // ID của đơn hàng
        cust_id: 'CUS123456',                      // ID khách hàng
    };

    try {
        const response = await axios.post(process.env.MONERIS_API_URL, data);
        console.log('Payment response:', response.data);
    } catch (error) {
        console.error('Error processing payment:', error);
    }
};

processPayment();