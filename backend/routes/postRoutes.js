const express = require('express')
const router = express.Router();
// const Post = require('../models/Post');
const {getPost, createPost} = require('../controllers/postControllers')

router.post("/", getPost);
router.get("/", createPost);

module.exports = router;