import axios from 'axios';

const URL = 'https://test.bitzup.com/market/loadTest';
const TOTAL_REQUESTS = 20; // change to desired number

// Function to fire one request
const sendRequest = async () => {
  try {
    const res = await axios.get(URL);
    console.log('[✔] Success:', res.data?.status);
  } catch (err) {
    console.error('[✘] Error:', err.response?.data || err.message);
  }
};

// Run in parallel
const runLoadTest = async () => {
  const requests = [];
  for (let i = 0; i < TOTAL_REQUESTS; i++) {
    requests.push(sendRequest());
  }

  await Promise.all(requests);
  console.log(`🚀 Load test complete: ${TOTAL_REQUESTS} requests sent`);
};

runLoadTest();