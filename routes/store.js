const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middlewares/authmiddlewares');
const Posts = require('../models/sale'); 

router.get('/', requireAuth, async function(req, res, next) {
    try {
        const { category } = req.query;
        let queryFilter = {};

        
        if (category && category !== 'none') {
            queryFilter.category = category;
        }

        const allPosts = await Posts.find(queryFilter).sort({ createdAt: -1 }).populate('user');

        res.render('store', { 
            user: req.session.user, 
            posts: allPosts,
            currentCategory: category || 'none' 
        });
    } catch (error) {
        next(error); 
    }
});

module.exports = router;