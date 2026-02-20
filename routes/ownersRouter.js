const express = require('express');
const router = express.Router();
const ownerModel = require('../models/owner-models');

router.get('/', (req, res) => {
    res.send('Owners route');
});



if(process.env.NODE_ENV === "development"){
    router.post('/create', (req, res) => {
    res.send("hey its working");
});
}


module.exports = router;