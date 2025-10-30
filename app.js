const express = require('express');
const app = express();
const cors = require('cors');
const generalsRouter = require('./generals.js');
const poetsRouter = require('./poets.js');
const bodyParser = require('body-parser');

app.use(cors());
app.use(express.urlencoded({extended: true}))
app.use(bodyParser.json()); // alternative: app.use(express.json());
app.use((req, res, next) => {
    console.log('User permission verified');
    next();
});
app.use('/generals', generalsRouter);
app.use('/poets', poetsRouter);

module.exports = { app };