const axios = require('axios');
(async () => {
  try {
    const res = await axios.post('http://localhost:5000/signup', {
      name: 'NodeTest',
      email: 'nodetest@example.com',
      password: 'pass1234'
    });
    console.log('resp', res.data);
  } catch (err) {
    if (err.response) console.log('err resp', err.response.data);
    else console.log('err', err.message);
  }
})();
