const express = require("express");
const { body, param } = require("express-validator");
const controller = require("../controllers/product.controller");
const { validate } = require("../middlewares/validate.middleware");

const router = express.Router();

router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("price").isFloat({ min: 0 }).withMessage("Price must be >= 0"),
    body("category").notEmpty().withMessage("Category is required"),
    body("stock").isInt({ min: 0 }).withMessage("Stock must be >= 0"),
    validate,
  ],
  controller.createProduct
);

router.get("/", controller.getAllProducts);

router.get(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid ID"), validate],
  controller.getProductById
);

router.put(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid ID"), validate],
  controller.updateProduct
);

router.delete(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid ID"), validate],
  controller.deleteProduct
);

module.exports = router;