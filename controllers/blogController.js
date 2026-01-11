const Blog = require("../models/Blog");
const User = require("../models/User");
const mongoose = require("mongoose");

/**
 * CREATE BLOG
 */
exports.createBlog = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Check if file upload failed
    if (req.body.image === 'undefined' || req.body.image === 'null') {
       req.body.image = '';
    }

    // Handle case where image might be binary string due to incorrect frontend FormData
    if (typeof req.body.image === 'string' && req.body.image.includes('binary')) {
      req.body.image = '';
    }

    const image = req.file
      ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
      : req.body.image;

    const blog = await Blog.create({
      title: req.body.title,
      content: req.body.content,
      category: req.body.category,
      image: image,
      author: user.name,
      userId: user._id,
    });

    res.status(201).json({ success: true, message: "Blog created successfully", data: blog });
  } catch (error) {
    console.error("Create blog error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: Object.values(error.errors).map((e) => e.message),
      });
    }

    res.status(500).json({ success: false, message: "Failed to create blog" });
  }
};

/**
 * GET ALL BLOGS (FILTER + SEARCH + PAGINATION)
 */
exports.getAllBlogs = async (req, res) => {
  try {
    const {
      category,
      page = 1,
      limit = 10,
      userId,
      search,
      author,
    } = req.query;

    const filter = {};

    if (category) filter.category = category;

    if (userId && mongoose.Types.ObjectId.isValid(userId)) {
      filter.userId = userId;
    }

    if (author) {
      filter.author = { $regex: author, $options: "i" };
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [blogs, total] = await Promise.all([
      Blog.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Blog.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      blogs,
    });
  } catch (error) {
    console.error("Get blogs error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch blogs" });
  }
};

/**
 * GET BLOG BY ID
 */
exports.getBlogById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid blog ID" });
    }

    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog not found" });
    }

    res.status(200).json({ success: true, data: blog });
  } catch (error) {
    console.error("Get blog error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch blog" });
  }
};

/**
 * GET DISTINCT CATEGORIES
 */
exports.getCategories = async (_req, res) => {
  try {
    const categories = await Blog.distinct("category");
    res.status(200).json({ success: true, data: categories });
  } catch (error) {
    console.error("Get categories error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch categories" });
  }
};

/**
 * GET DISTINCT AUTHORS
 */
exports.getAuthors = async (_req, res) => {
  try {
    const authors = await Blog.distinct("author");
    res.status(200).json({ success: true, data: authors });
  } catch (error) {
    console.error("Get authors error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch authors" });
  }
};

/**
 * UPDATE BLOG
 */
exports.updateBlog = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid blog ID" });
    }

    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog not found" });
    }

    if (blog.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: "You are not allowed to edit this blog" });
    }

    const updates = { ...req.body };

    if (req.file) {
      updates.image = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    }

    const updated = await Blog.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, message: "Blog updated successfully", data: updated });
  } catch (error) {
    console.error("Update blog error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: Object.values(error.errors).map((e) => e.message),
      });
    }

    res.status(500).json({ success: false, message: "Failed to update blog" });
  }
};

/**
 * DELETE BLOG
 */
exports.deleteBlog = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid blog ID" });
    }

    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog not found" });
    }

    if (blog.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: "You are not allowed to delete this blog" });
    }

    await blog.deleteOne();
    res.status(200).json({ success: true, message: "Blog deleted successfully" });
  } catch (error) {
    console.error("Delete blog error:", error);
    res.status(500).json({ success: false, message: "Failed to delete blog" });
  }
};
