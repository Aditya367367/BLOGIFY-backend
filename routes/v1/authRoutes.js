const express = require("express");
const router = express.Router();

const authController = require("../../controllers/authController");
const { loginLimiter } = require("../../middleware/rateLimiter");
const validate = require("../../middleware/validateRequest");
const { signupSchema, loginSchema } = require("../../validators/authValidator");

router.post("/signup", validate(signupSchema), authController.signup);
router.post("/login", loginLimiter, validate(loginSchema), authController.login);
router.post("/logout", authController.logout);
router.post("/refresh", authController.refreshToken);

module.exports = router;
