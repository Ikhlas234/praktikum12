const express = require("express");
const router = express.Router();
const penulisController = require("../controllers/penulisController");
const komikController = require("../controllers/komikController");
const genreController = require("../controllers/genreController");
const authMiddleware = require("../middlewares/authMiddleware");
const uploadMiddleware = require("../middlewares/uploadMiddleware");

router.post("/register", penulisController.register);
router.post("/login", penulisController.login);

