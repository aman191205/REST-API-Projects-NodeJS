const Comment = require("../models/Comment");
const Post = require("../models/Post");
const User = require("../models/User");


// ADD COMMENT
exports.addComment = async (req, res) => {

    try {

        const post = await Post.findById(req.params.postId);

        if (!post) {

            return res.status(404).json({
                message: "Post not found"
            });
        }

        const user = await User.findById(req.body.user);

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });
        }

        const comment = await Comment.create({
            text: req.body.text,
            post: req.params.postId,
            user: req.body.user
        });

        res.status(201).json(comment);
    }
    catch (error) {

        res.status(400).json({
            message: error.message
        });
    }
};



// GET COMMENTS
exports.getComments = async (req, res) => {

    try {

        const comments = await Comment.find({
            post: req.params.postId
        }).populate("user", "username email");

        res.status(200).json(comments);
    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};



// DELETE COMMENT
exports.deleteComment = async (req, res) => {

    try {

        const comment = await Comment.findByIdAndDelete(req.params.id);

        if (!comment) {

            return res.status(404).json({
                message: "Comment not found"
            });
        }

        res.status(200).json({
            message: "Comment deleted"
        });
    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};