const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/studentwellness')
  .then(() => console.log('✅ MongoDB Connected!'))
  .catch(err => console.log('❌ Error:', err));

app.get('/', (req, res) => {
  res.json({ message: '🎓 StudentWell API is running!' });
});

app.post('/api/student', async (req, res) => {
  res.json({ success: true, data: req.body });
});

app.post('/api/mood', async (req, res) => {
  res.json({ success: true, data: req.body });
});

app.post('/api/contact', async (req, res) => {
  res.json({ success: true, message: 'Message received!' });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});