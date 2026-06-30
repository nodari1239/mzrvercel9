const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middlewares/authmiddlewares');
const Post = require('../models/sale');


router.get('/', requireAuth, async function(req, res, next) {
    try {
        const userId = req.session.user._id || req.session.user.id;
        
        
        const myPosts = await Post.find({ user: userId }).sort({ createdAt: -1 });

        res.render('profile', {
            user: req.session.user,
            posts: myPosts,
            message: null
        });
    } catch (error) {
        next(error);
    }
});


router.post('/edit/:id', requireAuth, async function(req, res, next) {
    try {
        const postId = req.params.id;
        const userId = req.session.user._id || req.session.user.id;
        const { title, content, category } = req.body;

        
        await Post.findOneAndUpdate(
            { _id: postId, user: userId },
            { title, content, category }
        );

        res.redirect('/profile');
    } catch (error) {
        next(error);
    }
});


router.post('/delete/:id', requireAuth, async function(req, res, next) {
    try {
        const postId = req.params.id;
        const userId = req.session.user._id || req.session.user.id;

        
        await Post.findOneAndDelete({ _id: postId, user: userId });

        res.redirect('/profile');
    } catch (error) {
        next(error);
    }
});

module.exports = router;