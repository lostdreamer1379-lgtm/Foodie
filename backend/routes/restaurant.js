const express = require("express");
const router = express.Router();
const {getAllRestaurants} = require("../controller/restaurentController");

router.route("/").get(getAllRestaurants);



module.exports = router;