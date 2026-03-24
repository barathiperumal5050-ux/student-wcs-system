const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const Student = require('./models/Student');
const Mood = require('./models/Mood');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/studentwellness')
  .then(() => console.log('✅ MongoDB Connected!'))
  .catch(err => console.log('❌ Error:', err));

app.get('/', (req, res) => {
  res.json({ message: '🎓 StudentWell API is running!' });
});

app.post('/api/student', async (req, res) => {
  try {
    const { email } = req.body;
    const student = await Student.findOneAndUpdate(
      { email },
      req.body,
      { upsert: true, new: true }
    );
    res.json({ success: true, student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/student/:email', async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.params.email });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/mood', async (req, res) => {
  try {
    const mood = new Mood(req.body);
    await mood.save();
    res.json({ success: true, mood });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/mood/:email', async (req, res) => {
  try {
    const moods = await Mood.find({ studentEmail: req.params.email })
                            .sort({ date: -1 });
    res.json(moods);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    res.json({ success: true, message: 'Message received!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});