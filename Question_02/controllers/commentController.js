const Comment = require("../models/Comment");
const User = require("../models/User");
const Post = require("../models/Post");

exports.addComment = async (req, res) => {
  try {
    const { postId } = req.params;

    const postExists = await Post.findById(postId);
    const userExists = await User.findById(req.body.user);

    if (!postExists || !userExists)
      return res.status(404).json({ message: "Invalid post or user" });

    const comment = await Comment.create({
      text: req.body.text,
      post: postId,
      user: req.body.user
    });

    res.status(201).json(comment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate("user", "username email");

    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.deleteComment = async (req, res) => {
  try {
    await Comment.findByIdAndDelete(req.params.id);
    res.json({ message: "Comment deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};