// // // const express = require('express');
// // // const mongoose = require('mongoose');
// // // const bcrypt = require('bcryptjs');
// // // const cors = require('cors');
// // // const bodyParser = require('body-parser');

// // // const app = express();
// // // app.use(cors());
// // // app.use(bodyParser.json());

// // // // Connect to MongoDB
// // // mongoose.connect('mongodb://127.0.0.1:27017/Medisync', {
// // //     useNewUrlParser: true,
// // //     useUnifiedTopology: true
// // // }).then(() => console.log('MongoDB Connected'))
// // //   .catch(err => console.log(err));

// // // // User Schema
// // // const UserSchema = new mongoose.Schema({
// // //     username: String,
// // //     email: String,
// // //     password: String
// // // });

// // // const User = mongoose.model('User', UserSchema);

// // // // Sign Up API
// // // app.post('/signup', async (req, res) => {
// // //     const { username, email, password } = req.body;
    
// // //     // Check if user already exists
// // //     const existingUser = await User.findOne({ email });
// // //     if (existingUser) return res.status(400).json({ message: "User already exists" });

// // //     // Encrypt password
// // //     const hashedPassword = await bcrypt.hash(password, 10);

// // //     // Save user in database
// // //     const newUser = new User({ username, email, password: hashedPassword });
// // //     await newUser.save();
// // //     res.status(201).json({ message: "User registered successfully" });
// // // });

// // // // Login API
// // // app.post('/login', async (req, res) => {
// // //     const { email, password } = req.body;

// // //     // Find user in database
// // //     const user = await User.findOne({ email });
// // //     if (!user) return res.status(400).json({ message: "User not found" });

// // //     // Check password
// // //     const isMatch = await bcrypt.compare(password, user.password);
// // //     if (!isMatch) return res.status(400).json({ message: "Incorrect password" });

// // //     res.json({ message: "Login successful", user });
// // // });

// // // // Start server
// // // app.listen(5000, () => {
// // //     console.log("Server running on port 5000");
// // // });
// // const express = require("express");
// // const mongoose = require("mongoose");
// // const bcrypt = require("bcryptjs");
// // const cors = require("cors");
// // const bodyParser = require("body-parser");

// // const app = express();
// // app.use(cors());
// // app.use(bodyParser.json());

// // // Connect to MongoDB
// // mongoose
// //   .connect("mongodb://127.0.0.1:27017/Medisync", {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
// //   .then(() => console.log("MongoDB Connected"))
// //   .catch((err) => console.log(err));

// // // User Schema (Doctors)
// // const UserSchema = new mongoose.Schema({
// //   username: String,
// //   email: String,
// //   password: String,
// //   doctorName: String,
// //   hospitalAddress: String,
// // });

// // const User = mongoose.model("User", UserSchema);

// // // Patient Schema
// // const PatientSchema = new mongoose.Schema({
// //   doctorEmail: String, // Links the patient to a specific doctor
// //   patientName: String,
// //   visitDate: String,
// //   purpose: String,
// //   medication: String,
// // });

// // const Patient = mongoose.model("Patient", PatientSchema);

// // // Sign Up API (Doctor Registration)
// // app.post("/signup", async (req, res) => {
// //   const { username, email, password, doctorName, hospitalAddress } = req.body;

// //   // Check if user already exists
// //   const existingUser = await User.findOne({ email });
// //   if (existingUser)
// //     return res.status(400).json({ message: "User already exists" });

// //   // Encrypt password
// //   const hashedPassword = await bcrypt.hash(password, 10);

// //   // Save doctor in database
// //   const newUser = new User({
// //     username,
// //     email,
// //     password: hashedPassword,
// //     doctorName,
// //     hospitalAddress,
// //   });

// //   await newUser.save();
// //   res.status(201).json({ message: "User registered successfully" });
// // });

// // // Login API (Doctor Login)
// // app.post("/login", async (req, res) => {
// //   const { email, password } = req.body;

// //   // Find doctor in database
// //   const user = await User.findOne({ email });
// //   if (!user) return res.status(400).json({ message: "User not found" });

// //   // Check password
// //   const isMatch = await bcrypt.compare(password, user.password);
// //   if (!isMatch) return res.status(400).json({ message: "Incorrect password" });

// //   res.json({
// //     message: "Login successful",
// //     user: {
// //       doctorName: user.doctorName,
// //       hospitalAddress: user.hospitalAddress,
// //       email: user.email,
// //     },
// //   });
// // });

// // // Add Patient API
// // app.post("/addPatient", async (req, res) => {
// //   const { doctorEmail, patientName, visitDate, purpose, medication } = req.body;

// //   const newPatient = new Patient({
// //     doctorEmail,
// //     patientName,
// //     visitDate,
// //     purpose,
// //     medication,
// //   });

// //   await newPatient.save();
// //   res.status(201).json({ message: "Patient added successfully" });
// // });

// // // Get Patients API
// // app.get("/getPatients/:doctorEmail", async (req, res) => {
// //   const doctorEmail = req.params.doctorEmail;
// //   const patients = await Patient.find({ doctorEmail });

// //   res.json(patients);
// // });

// // // Start server
// // app.listen(5000, () => {
// //   console.log("Server running on port 5000");
// // });

// const express = require("express");
// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");
// const cors = require("cors");
// const bodyParser = require("body-parser");
// const jwt = require("jsonwebtoken");

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// const SECRET_KEY = "your_secret_key"; // Change this to a secure key

// // Connect to MongoDB
// mongoose
//   .connect("mongodb://127.0.0.1:27017/Medisync", {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => console.log("MongoDB Connected"))
//   .catch((err) => console.log(err));

// // User Schema (Doctors)
// const UserSchema = new mongoose.Schema({
//   username: String,
//   email: String,
//   password: String,
//   doctorName: String,
//   hospitalAddress: String,
// });

// const User = mongoose.model("User", UserSchema);

// // Patient Schema
// const PatientSchema = new mongoose.Schema({
//   doctorEmail: String, // Links the patient to a specific doctor
//   patientName: String,
//   visitDate: String,
//   purpose: String,
//   medication: String,
// });

// const Patient = mongoose.model("Patient", PatientSchema);

// // Middleware for Authentication
// const authenticateToken = (req, res, next) => {
//   const token = req.headers["authorization"];
//   if (!token) return res.status(401).json({ message: "Unauthorized access" });

//   jwt.verify(token, SECRET_KEY, (err, user) => {
//     if (err) return res.status(403).json({ message: "Token is invalid or expired" });
//     req.user = user;
//     next();
//   });
// };

// // Sign Up API (Doctor Registration)
// app.post("/signup", async (req, res) => {
//   const { username, email, password, doctorName, hospitalAddress } = req.body;

//   // Check if user already exists
//   const existingUser = await User.findOne({ email });
//   if (existingUser)
//     return res.status(400).json({ message: "User already exists" });

//   // Encrypt password
//   const hashedPassword = await bcrypt.hash(password, 10);

//   // Save doctor in database
//   const newUser = new User({
//     username,
//     email,
//     password: hashedPassword,
//     doctorName,
//     hospitalAddress,
//   });

//   await newUser.save();
//   res.status(201).json({ message: "User registered successfully" });
// });

// // Login API (Doctor Login)
// app.post("/login", async (req, res) => {
//   const { email, password } = req.body;

//   // Find doctor in database
//   const user = await User.findOne({ email });
//   if (!user) return res.status(400).json({ message: "User not found" });

//   // Check password
//   const isMatch = await bcrypt.compare(password, user.password);
//   if (!isMatch) return res.status(400).json({ message: "Incorrect password" });

//   // Generate JWT token
//   const token = jwt.sign(
//     { email: user.email, doctorName: user.doctorName, hospitalAddress: user.hospitalAddress },
//     SECRET_KEY,
//     { expiresIn: "1h" }
//   );

//   res.json({
//     message: "Login successful",
//     token,
//     user: {
//       doctorName: user.doctorName,
//       hospitalAddress: user.hospitalAddress,
//       email: user.email,
//     },
//   });
// });

// // Add Patient API
// app.post("/addPatient", authenticateToken, async (req, res) => {
//   const { patientName, visitDate, purpose, medication } = req.body;
//   const doctorEmail = req.user.email; // Get email from token

//   const newPatient = new Patient({
//     doctorEmail,
//     patientName,
//     visitDate,
//     purpose,
//     medication,
//   });

//   await newPatient.save();
//   res.status(201).json({ message: "Patient added successfully" });
// });

// // Get Patients API
// app.get("/getPatients", authenticateToken, async (req, res) => {
//   const doctorEmail = req.user.email; // Get email from token
//   const patients = await Patient.find({ doctorEmail });

//   res.json(patients);
// });

// // Start server
// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const cors = require("cors");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const SECRET_KEY = "your_secret_key";

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/Medisync", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Doctor Schema
const UserSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String,
    doctorName: String,
    hospitalAddress: String,
});

const User = mongoose.model("User", UserSchema);

// Patient Schema
const PatientSchema = new mongoose.Schema({
    doctorEmail: String,
    patientName: String,
    visitDate: String,
    purpose: String,
    medication: String,
});

const Patient = mongoose.model("Patient", PatientSchema);

// Authentication Middleware
const authenticateToken = (req, res, next) => {
    const token = req.headers["authorization"];
    if (!token) return res.status(401).json({ message: "Unauthorized access" });

    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) return res.status(403).json({ message: "Token expired or invalid" });
        req.user = decoded; // Store user data in request object
        next();
    });
};

// Sign Up API
app.post("/signup", async (req, res) => {
    const { username, email, password, doctorName, hospitalAddress } = req.body;
    const existingUser = await User.findOne({ email });

    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hashedPassword, doctorName, hospitalAddress });

    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
});

// Login API (FIXED)
app.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !await bcrypt.compare(password, user.password))
        return res.status(400).json({ message: "Invalid credentials" });

    // Token now contains doctorName, hospitalAddress, and email
    const tokenPayload = {
        userId: user._id,
        email: user.email,
        doctorName: user.doctorName,
        hospitalAddress: user.hospitalAddress
    };

    const token = jwt.sign(tokenPayload, SECRET_KEY, { expiresIn: "1h" });

    res.json({ 
        message: "Login successful", 
        token, 
        user: tokenPayload  // Send doctor details directly to frontend
    });
});

// Fetch Doctor Details (FIXED)
app.get("/doctor-details", authenticateToken, async (req, res) => {
    try {
        const user = await User.findOne({ email: req.user.email });
        if (!user) return res.status(404).json({ message: "User not found" });

        res.json({ doctorName: user.doctorName, hospitalAddress: user.hospitalAddress });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
});

// Add Patient API (FIXED)
app.post("/addPatient", authenticateToken, async (req, res) => {
    try {
        const newPatient = new Patient({
            doctorEmail: req.user.email, // Ensure email is retrieved properly
            ...req.body
        });

        await newPatient.save();
        res.status(201).json({ message: "Patient added successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error adding patient" });
    }
});

// Get Patients API (FIXED)
app.get("/getPatients", authenticateToken, async (req, res) => {
    try {
        const patients = await Patient.find({ doctorEmail: req.user.email });
        res.json(patients);
    } catch (error) {
        res.status(500).json({ message: "Error fetching patients" });
    }
});

// Start the Server
app.listen(5000, () => console.log("Server running on port 5000"));
