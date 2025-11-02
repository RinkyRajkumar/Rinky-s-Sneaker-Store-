const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/shoemania', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB');
}).catch((err) => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

// --- User Model (from previous login functionality) ---
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true }, // WARNING: Storing plain text password
});
const User = mongoose.model('User', userSchema);

// --- Define ContactMessage Schema and Model ---
const contactMessageSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  subject: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true },
  receivedAt: { type: Date, default: Date.now } // Automatically set the date when message is received
});

const ContactMessage = mongoose.model('ContactMessage', contactMessageSchema);


// --- Login Route (from previous functionality) ---
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  try {
    let user = await User.findOne({ email: email.toLowerCase() });

    if (user) {
      if (user.password === password) { // WARNING: Plain text password comparison
        res.json({ success: true, message: 'Login successful!' });
      } else {
        res.status(401).json({ success: false, message: 'Invalid password.' });
      }
    } else {
      const newUser = new User({
        email: email.toLowerCase(),
        password: password, // WARNING: Storing plain text password
      });
      await newUser.save();
      res.json({ success: true, message: 'Account created and logged in successfully!' });
    }
  } catch (error) {
    console.error('Login/Register error:', error);
    if (error.code === 11000) {
        return res.status(409).json({ success: false, message: 'Email already exists with a different password configuration.' });
    }
    res.status(500).json({ success: false, message: 'Server error during login/registration.' });
  }
});


// --- Contact Form Submission Route - MODIFIED TO SAVE TO MONGODB ---
app.post('/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  // Basic email validation
  if (!email.includes('@') || !email.includes('.')) {
    return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
  }

  try {
    // Create a new contact message document
    const newContactMessage = new ContactMessage({
      name,
      email,
      subject,
      message
    });

    // Save the message to the database
    await newContactMessage.save();

    console.log('--- New Contact Message Saved to MongoDB ---');
    console.log(newContactMessage);
    console.log('------------------------------------------');

    res.json({ success: true, message: 'Your message has been received and saved! We will get back to you shortly.' });

  } catch (error) {
    console.error('Error saving contact message to MongoDB:', error);
    // Check for Mongoose validation errors specifically
    if (error.name === 'ValidationError') {
        let errors = {};
        Object.keys(error.errors).forEach((key) => {
            errors[key] = error.errors[key].message;
        });
        return res.status(400).json({ success: false, message: 'Validation Error', errors });
    }
    res.status(500).json({ success: false, message: 'Server error: Could not process or save your message.' });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});