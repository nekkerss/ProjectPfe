const express = require("express");
const router = express.Router();
const { createClaim, getClaims } = require("../controllers/claimController");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, createClaim);
router.get("/", auth, getClaims);

module.exports = router;