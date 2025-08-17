const express = require("express")
const router = express.Router();
const promptsController = require("../controllers/prompts.controller");
const { authUser } = require("../middlewares/auth.middlewares");

router.post("/prompts",authUser, promptsController.getPrompts);

module.exports = router;