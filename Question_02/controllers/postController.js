const Post = require("../models/Post");
const User = require("../models/User");
const Comment = require("../models/Comment");

exports.createPost = async (req, res) => {
  try {
    const userExists = await User.findById(req.body.author);
    if (!userExists) return res.status(404).json({ message: "User not found" });

    const post = await Post.create(req.body);
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "username email");

    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.getByTag = async (req, res) => {
  try {
    const posts = await Post.find({ tags: req.params.tag });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("author", "username email");

    const comments = await Comment.find({ post: req.params.id })
      .populate("user", "username email");

    res.json({ post, comments });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
exports.deletePost = async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    await Comment.deleteMany({ post: req.params.id });

    res.json({ message: "Post + comments deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};