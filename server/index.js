const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Ensure uploads directory exists
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// In-memory storage
let contacts = [];
let nextId = 1;

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// GET all contacts
app.get('/api/contacts', (req, res) => {
  res.json(contacts);
});

// POST new contact
app.post('/api/contacts', upload.single('photo'), (req, res) => {
  const { name, phone, email } = req.body;
  const contact = {
    id: nextId++,
    name,
    phone,
    email,
    photo: req.file ? `/uploads/${req.file.filename}` : null
  };
  contacts.push(contact);
  res.json(contact);
});

// DELETE contact
app.delete('/api/contacts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  contacts = contacts.filter(c => c.id !== id);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
