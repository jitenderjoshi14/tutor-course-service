const express = require('express');
const cors = require('cors');
const helmet = require('helmet')
const dotenv = require('dotenv')
const courseRouter = require('./src/routes/course')
const cookieParser = require('cookie-parser')

dotenv.config();  // loads env var from .env to process.env

const app = express();


//Middleware
const allowedOrigins = [
  "http://localhost:3000"
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true, // allow cookies to be sent and received
}));

app.use(helmet()); //set secure HTTP headers (adds X-Frame-Options, X-XSS-Protection etc)
app.use(express.json()); // parse incoming request with JSON payloads (req.body)
app.use(express.urlencoded({extended: true}))
app.use(cookieParser());

app.use('/', courseRouter);

//simple route for testing
app.get('/', (req, res)=>{
    res.send('course server running');
})

module.exports = app;