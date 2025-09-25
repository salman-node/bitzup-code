import { RestClientV5 } from 'bybit-api';

const client = new RestClientV5({
    testnet: true,
});
const response = await client.getFeeRate({
            category: 'linear',
            symbol: 'BTCUSDT',
        });

        console.log(response);