var express = require('express');
var router = express.Router();
const {requireAuth} = require('../middlewares/authmiddlewares');


router.get('/', requireAuth, function(req, res, next) {
res.redirect('/store');
});

module.exports = router;
