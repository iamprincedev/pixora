const express = require("express");
const multer = require("multer");
const postModel = require("./models/post.model");
const cors = require("cors");
const uploadImage = require("./services/storage.service");

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

app.post("/create-post", upload.single("image"), async (req, res) => {
  const result = await uploadImage(req.file.buffer);
  const post = await postModel.create({
    image: result.url,
    caption: req.body.caption,
  });
  res.json({ message: "Post created successfully", post: post });
});

app.get("/posts", async (req, res) => {
  const posts = await postModel.find();
  return res.status(200).json({
    message: "Fetched",
    posts,
  });
});

module.exports = app;
