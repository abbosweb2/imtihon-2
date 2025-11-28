const express = require("express");
const router = express.Router();
const controller = require("../controller/delivery_method.controller");

/**
 * @swagger
 * /api/delivery-methods:
 *   get:
 *     summary: Get all delivery methods
 *     tags: [Delivery Methods]
 *     responses:
 *       200:
 *         description: List of delivery methods
 */
router.get("/", controller.getDeliveryMethods);

/**
 * @swagger
 * /api/delivery-methods/{id}:
 *   get:
 *     summary: Get delivery method by ID
 *     tags: [Delivery Methods]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *     responses:
 *       200:
 *         description: Delivery method found
 */
router.get("/:id", controller.getDeliveryMethodById);

/**
 * @swagger
 * /api/delivery-methods:
 *   post:
 *     summary: Create a new delivery method
 *     tags: [Delivery Methods]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Express"
 *     responses:
 *       201:
 *         description: Created successfully
 */
router.post("/", controller.createDeliveryMethod);

/**
 * @swagger
 * /api/delivery-methods/{id}:
 *   put:
 *     summary: Update delivery method
 *     tags: [Delivery Methods]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Updated successfully
 */
router.put("/:id", controller.updateDeliveryMethod);

/**
 * @swagger
 * /api/delivery-methods/{id}:
 *   delete:
 *     summary: Delete delivery method
 *     tags: [Delivery Methods]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *     responses:
 *       200:
 *         description: Deleted successfully
 */
router.delete("/:id", controller.deleteDeliveryMethod);

module.exports = router;
