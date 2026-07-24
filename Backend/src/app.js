const express = require('express');
const postModel = require('./db/models/post.model');
const multer = require('multer');
const uploadFile = require('./services/storeage.service')
const cors = require('cors')

const app = express();
app.use(cors());
app.use(express.json());


const upload = multer({ storage: multer.memoryStorage() })

app.use(express.json());// raw format ke data ko json

app.post('/create-posts', upload.single('image'), async (req, res) => {
    console.log("Route hit");
    console.log("Body:", req.body);
    console.log("File:", req.file);

    try {
        const result = await uploadFile(req.file.buffer);

        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption
        });

        res.status(201).json({
            msg: "Post created successfully",
            post
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: err.message
        });
    }
});
app.get("/posts", async (req, res) => {
    try {
        const posts = await postModel.find();

        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch posts",
            error: error.message
        });
    }
});

module.exports = app;