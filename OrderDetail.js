require('dotenv').config();
const axios = require('axios');

// Function để tra cứu giao dịch
const lookupTransaction = async (orderId) => {
    const data = {
        store_id: process.env.MONERIS_MERCHANT_ID,
        api_token: process.env.MONERIS_API_KEY,
        order_id: orderId,
    };

    try {
        const response = await axios.post(process.env.MONERIS_API_URL, data);
        console.log(response)
        console.log('Transaction Lookup Response:', response.data);
    } catch (error) {
        console.error('Error looking up transaction:', error.response?.data || error.message);
    }
};

// Tra cứu giao dịch với order_id cụ thể
lookupTransaction('AlejandrosFoodDelivery-Purchase-1726187931203-3268'); // Thay 'ORD123456' bằng order_id thực tế của bạn
