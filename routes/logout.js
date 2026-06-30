const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middlewares/authmiddlewares');

router.get('/', requireAuth, function (req, res, next) {
    req.session.destroy();
res.clearCookie('connect.sid', { path: '/' });

    res.redirect('/login');
});

module.exports = router;