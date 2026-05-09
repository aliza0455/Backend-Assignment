const express = require("express");
const router = express.Router();

const {
  createPost,
  getPosts,
  getPostById,
  getByTag,
  updatePost,
  deletePost
} = require("../controllers/postController");

const {
  addComment,
  getComments
} = require("../controllers/commentController");

// POSTS
router.post("/", createPost);
router.get("/", getPosts);
router.get("/tag/:tag", getByTag);
router.get("/:id", getPostById);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);

// COMMENTS UNDER POSTS
router.post("/:postId/comments", addComment);
router.get("/:postId/comments", getComments);

module.exports = router;