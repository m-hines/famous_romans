const express = require('express');
const generalsRouter = express.Router();
const { generalsArray } = require('./data.js');

generalsRouter.get('/search/name/:name', (req, res, next) => {
    const searchQuery = req.query.name; // search by name, query string '?name=...'
    let responseArray = [];
    for (let i = 0; i < generalsArray.length; i ++) {
        if (generalsArray[i].name.includes(searchQuery)) {
            responseArray.push(generalsArray[i]);
        }
    }
    if (responseArray.length == 0) {
        res.status(404).send('Name not found');
    } else {
        res.send(responseArray);
    }
})

generalsRouter.get('/search/battle/:battle', (req, res, next) => {
    const searchQuery = req.query.battle; // search by battle, query string '?battle=...'
    let responseArray = [];
    for (let i = 0; i < generalsArray.length; i ++) {
        if (generalsArray[i].battles.includes(searchQuery)) {  // rewrite this condition, using .includes() inside a loop through the battles array
            responseArray.push(generalsArray[i]);
        }
    }
    if (responseArray.length == 0) {
        res.status(404).send('Battle not found');
    } else {
        res.send(responseArray);
    }
})

generalsRouter.get('/search/date/:date', (req, res, next) => {
    const searchQuery = req.query.date; // search by date, query string '?date=...'
    let responseArray = [];
    for (let i = 0; i < generalsArray.length; i ++) {
        if (generalsArray[i].lifetime.includes(searchQuery)) {
            responseArray.push(generalsArray[i]);
        }
    }
    if (responseArray.length == 0) {
        res.status(404).send('Date not found');
    } else {
        res.send(responseArray);
    }
})

generalsRouter.get('/:name', (req, res, next) => {
    const generalName = req.params.name;
    let responseArray = [];
    for (let i = 0; i < generalsArray.length; i ++) {
        if (generalsArray[i].name.includes(generalName)) {
            responseArray.push(generalsArray[i]);
        }
    }
    if (responseArray.length == 0) {
        res.status(404).send('General name not found');
    } else {
        res.send(responseArray);
    }
})

generalsRouter.get('/:name/battles', (req, res, next) => {
    const generalName = req.params.name;
    for (let i = 0; i < generalsArray.length; i ++) {
        if (generalsArray[i].name == generalName) {
            res.send(generalsArray[i].battles);
        }
    }
    res.status(404).send('Name not found');
})

generalsRouter.get('/', (req, res, next) => {
    res.send(generalsArray);
})

generalsRouter.post('/', (req, res, next) => {
    if (req.body.name && req.body.battles) {
        generalsArray.push(req.body);
        res.send(generalsArray[generalsArray.length - 1]);
    } else {
        console.error('Invalid input: new general must have a name and at least one battle.')
    }    
})

// update only general battles (req.body must contain "battles":):
generalsRouter.put('/:name/battle', (req, res, next) => {
    if (req.body.name) {
        console.log(`General name submitted by user: ${req.body.name}.`)
    } else {
        res.send('User did not supply general name.');
    }
    if (req.body.battles) {
        console.log(`General battle(s) submitted by user: ${req.body.battles}.`);
    } else {
        res.send('User did not supply a battle.');
    }
    const generalName = req.params.name;
    for (let i = 0; i < generalsArray.length; i ++) {
        if (generalsArray[i].name == generalName) {
            generalsArray[i].battles = req.body.battles;
            res.send(generalsArray[i]);
        }
    }
    res.status(404).send()
})

// add new general:
generalsRouter.put('/:name', (req, res, next) => {
    const generalName = req.params.name;
    for (let i = 0; i < generalsArray.length; i ++) {
        if (generalsArray[i].name == generalName) {
            generalsArray[i] = req.body;
            res.send(generalsArray[i]);
        }
    }
    res.status(404).send('General name not found.')
})

generalsRouter.delete('/:name', (req, res, next) => {
    const generalName = req.params.name;
    for (let i = 0; i < generalsArray.length; i ++) {
        if (generalsArray[i].name == generalName) {
            generalsArray.splice(i, 1);
            res.send(generalsArray);
        }
    }
})

module.exports = generalsRouter;