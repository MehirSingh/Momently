const express = require('express');
const postModel = require('./db/models/post.model');
const multer = require('multer');
const uploadFile = require('./services/storeage.service')

const app = express();
const upload = multer({ storage: multer.memoryStorage() })

app.use(express.json());// raw format ke data ko json

app.post('/create-posts',upload.single('image') ,async (req, res) => {

    const result = await uploadFile(req.file.buffer)

    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    })
    res.status(201).json({
        msg:"Post created sucessfully",
        post 
    })
})

module.exports = app;