const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');

const User = require('../models/user'); 

router.get('/', function(req, res, next) {
    res.render('login', ); 
});

router.post('/', async function(req, res, next) {
    const { email, password } = req.body;

    try {
        const foundUser = await User.findOne({ email });

        if (!foundUser) {
            return res.render('login', { message: 'Invalid email or password' });
        }

        const isMatch = bcrypt.compareSync(password, foundUser.password);

        if (isMatch) {
            
            req.session.user = { 
                _id: foundUser._id, 
                email: foundUser.email 
            };
            return res.redirect('/store');
        } else {
            return res.render('login', { message: 'Invalid email or password' });
        }

    } catch (error) {
        console.log(error);
        return res.render('login', { message: 'An error occurred during login.' });
    }
});

module.exports = router;