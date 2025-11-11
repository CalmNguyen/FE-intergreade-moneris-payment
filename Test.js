require('dotenv').config();
var moneris = require('moneris-node')({
    app_name: 'Alejandros Food Delivery',
    store_id: process.env.MONERIS_MERCHANT_ID,
    api_token: process.env.MONERIS_API_KEY,
    test: true
})
moneris.pay({
    amount: (5.99 * 2),
    card: '4242424242424242',
    expiry: '20/11',
    description: 'Two drinks'
}).then((result) => {
    console.log('--APROVED');
    console.log('Message: ' + result.msg);
    console.log('Receipt: ' + result.receipt);
    console.log('ISO: ' + result.iso);
    console.log('Reference Number: ' + result.reference);
    console.log('Raw Response:');
    console.log(result.raw);
})
    .catch((err) => {
        console.log('--DECLINED');
        console.log('Message: ' + err.message);
        console.log('Code: ' + err.code);
    })