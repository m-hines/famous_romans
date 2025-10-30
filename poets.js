const express = require('express');
const poetsRouter = express.Router();
const { poetsArray } = require('./data.js');

poetsRouter.get('/:id', (req, res, next) => {
    for (let i = 0; i < poetsArray.length; i ++) {
        if (poetsArray[i].id == req.query.id) {
            res.send(poetsArray[i]);
        }
    }
    res.status(404).send('Could not find poet with that id.');
})

poetsRouter.get('/', (req, res, next) => {
    res.send(poetsArray);
})

poetsRouter.post('/', (req, res, next) => {
    const newId = poetsArray.length + 1;
    const newPoet = req.body;
    newPoet.id = newId;
    poetsArray.push(newPoet);
    for (let i = 0; i < poetsArray.length; i ++) {
        if (poetsArray[i].id == newId && req.body.name) {
            res.send(poetsArray[i]);
        }
    }
    res.status(404).send('New poet must have name.');
})

// update a poet's poems:
poetsRouter.put('/:name/poems', (req, res, next) => {
    const poetName = req.params.name;
    if (req.body.name) {
        console.log(`Poet to update: ${req.body.name}`);
    } else {
        res.send('User did not supply poet name.');
    }
    if (req.body.newWorks) {
        console.log(`New poems: ${req.body.newWorks}`);
    } else {
        res.send('User did not supply new poems.');
    }
    for (let i = 0; i < poetsArray.length; i ++) {
        if (poetsArray[i].name.includes(req.body.name)) {
            poetsArray[i].works.push(req.body.newWorks);
            res.send(poetsArray[i].works);
        }
    }
    res.status(404).send('No poet with that name.');
})

// update everything in a poet object by name:
poetsRouter.put('/:name', (req, res, next) => {
    const poetName = req.params.name;
    for (let i = 0; i < poetsArray.length; i ++) {
        if (poetsArray[i].name.includes(poetName)) {
            poetId = poetsArray[i].id;
            poetsArray[i] = req.body;
            poetsArray[i].id = poetId;
            res.send(poetsArray[i]);
        }
    }
    res.status(404).send('No poet with that name.');
})

poetsRouter.delete('/:name', (req, res, next) => {
    console.log('deleting...');
    for (let i = 0; i < poetsArray.length; i ++) {
        if (poetsArray[i].name == req.params.name) {
            poetsArray.splice(i, 1);
            res.send(poetsArray)
        }
    }
})

module.exports = poetsRouter;