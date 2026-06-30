const express = require('express');
const router = express.Router();
const multer = require('multer');
const { requireAuth } = require('../middlewares/authmiddlewares');
const Post = require('../models/sale'); 


const storage = multer.memoryStorage();
const upload = multer({ storage: storage });


router.get('/', requireAuth, function(req, res, next) {
    res.render('post', { user: req.session.user });
});


router.post('/', requireAuth, upload.single('image'), async function(req, res, next) {
  
  
    try {
        
        const { title, content, category } = req.body;

        if (!req.file) {
            return res.status(400).send('Error: Please select an image.');
        }

        let authorId = null;
        if (req.session && req.session.user) {
            authorId = req.session.user._id || req.session.user.id;
        }

        
        const newPost = new Post({
            title: title,
            content: content,
            category: category, 
            imageData: req.file.buffer,        
            imageMimeType: req.file.mimetype,  
            user: authorId 
        });

        await newPost.save(); 
        res.redirect('/store');

    } catch (error) {
        next(error);
    }
});

module.exports = router;