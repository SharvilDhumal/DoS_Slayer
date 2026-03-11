const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Fake database
let users = {
  'user123': {
    id: 'user123',
    name: 'John Doe',
    balance: 50000.00,
    transactions: [
      { id: 't1', type: 'deposit', amount: 5000, date: new Date(Date.now() - 86400000 * 2).toISOString(), description: 'Salary' },
      { id: 't2', type: 'withdrawal', amount: 200, date: new Date(Date.now() - 86400000).toISOString(), description: 'ATM' }
    ]
  }
};

// Global statistics for DoS simulation
let requestCount = 0;
let startTime = Date.now();

// Request logging middleware
app.use((req, res, next) => {
  requestCount++;
  const elapsedSeconds = (Date.now() - startTime) / 1000;
  const reqPerSec = elapsedSeconds > 0 ? (requestCount / elapsedSeconds).toFixed(2) : 0;
  
  if (requestCount % 50 === 0 || requestCount < 10) {
      console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} | Total Requests: ${requestCount} | Rate: ${reqPerSec} req/sec`);
  }
  
  // Simulate severe resource exhaustion/thread starvation when under attack
  if (reqPerSec > 50) {
      // Delay the response heavily (15 to 30 seconds) to simulate a completely overwhelmed server
      // This will cause the React frontend to hang significantly on the loading spinners.
      setTimeout(next, 15000 + Math.random() * 15000);
  } else {
      next();
  }
});

// Reset stats endpoint (for testing)
app.post('/api/reset-stats', (req, res) => {
  requestCount = 0;
  startTime = Date.now();
  res.json({ message: 'Stats reset' });
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  // Dummy authentication
  if (username && password) {
      res.json({ success: true, token: 'fake-jwt-token', userId: 'user123' });
  } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

app.get('/api/account', (req, res) => {
  const user = users['user123'];
  res.json({
      name: user.name,
      balance: user.balance
  });
});

app.get('/api/transactions', (req, res) => {
  const user = users['user123'];
  res.json(user.transactions);
});

app.post('/api/transfer', (req, res) => {
  const { amount, toAccount, description } = req.body;
  const user = users['user123'];
  
  if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid amount' });
  }
  if (amount > user.balance) {
      return res.status(400).json({ success: false, message: 'Insufficient funds' });
  }

  // Process transfer
  user.balance -= amount;
  
  const newTx = {
      id: `t${Date.now()}`,
      type: 'transfer',
      amount: amount,
      date: new Date().toISOString(),
      description: description || `Transfer to ${toAccount}`
  };
  
  user.transactions.unshift(newTx);
  
  res.json({ success: true, message: 'Transfer successful', newBalance: user.balance });
});

app.listen(PORT, () => {
  console.log(`Banking server running on http://localhost:${PORT}`);
  console.log(`Monitoring traffic to demonstrate DoS attacks...`);
});
