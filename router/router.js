const express = require("express");
const router = express.Router();

const controller = require("./controller");

router.route("/").get(controller.home);
router.route("/user").get(controller.user);
router.route("/product").get(controller.product);
router.route("/order").post(controller.postorder);
router.route("/showorder").get(controller.showorder);
router.route("/register").post(controller.register);

module.exports = router;