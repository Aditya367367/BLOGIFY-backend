const express = require("express");
const router = express.Router();
const auth = require("../../middleware/authMiddleware");
const blogController = require("../../controllers/blogController");
const upload = require("../../middleware/uploadMiddleware");

router.post("/", auth, upload.single("image"), blogController.createBlog);
router.get("/categories", blogController.getCategories);
router.get("/authors", blogController.getAuthors);
router.get("/", blogController.getAllBlogs); // Public access allowed for reading
router.get("/:id", blogController.getBlogById); // Public access allowed
router.put("/:id", auth, upload.single("image"), blogController.updateBlog);
router.delete("/:id", auth, blogController.deleteBlog);

module.exports = router;
