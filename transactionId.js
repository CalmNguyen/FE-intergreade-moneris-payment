require('dotenv').config();
const axios = require('axios');
const lookupTransaction = async (transactionId) => {
    const data = {
        store_id: process.env.MONERIS_MERCHANT_ID,
        api_token: process.env.MONERIS_API_KEY,
        txn_id: transactionId,
    };

    try {
        const response = await axios.post(process.env.MONERIS_API_URL, data);
        console.log('Transaction Lookup Response:', response.data);
    } catch (error) {
        console.error('Error looking up transaction:', error.response?.data || error.message);
    }
};

// Thay '1-0_894' bằng TransID thực tế của bạn
lookupTransaction('1-0_894');
