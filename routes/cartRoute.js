const express = require("express");
const router = express.Router();
const cartController = require("../controller/cartController");

/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: Cart CRUD API
 */

// CREATE
/**
 * @swagger
 * /api/cart:
 *   post:
 *     summary: Create a new cart
 *     tags: [Cart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *               createdAt:
 *                 type: string
 *               finishedAt:
 *                 type: string
 *               status_id:
 *                 type: string
 *             required:
 *               - customer_id
 *               - createdAt
 *               - finishedAt
 *               - status_id
 *     responses:
 *       201:
 *         description: Cart created successfully
 */
router.post("/", cartController.createCart);

// GET ALL
/**
 * @swagger
 * /api/cart:
 *   get:
 *     summary: Get all carts
 *     tags: [Cart]
 *     responses:
 *       200:
 *         description: List of all carts
 */
router.get("/", cartController.getAllCarts);

// GET BY ID
/**
 * @swagger
 * /api/cart/{id}:
 *   get:
 *     summary: Get a cart by ID
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cart found
 *       404:
 *         description: Cart not found
 */
router.get("/:id", cartController.getCartById);

// UPDATE
/**
 * @swagger
 * /api/cart/{id}:
 *   put:
 *     summary: Update a cart by ID
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *               createdAt:
 *                 type: string
 *               finishedAt:
 *                 type: string
 *               status_id:
 *                 type: string
 *             required:
 *               - customer_id
 *               - createdAt
 *               - finishedAt
 *               - status_id
 *     responses:
 *       200:
 *         description: Cart updated successfully
 *       404:
 *         description: Cart not found
 */
router.put("/:id", cartController.updateCart);

// DELETE
/**
 * @swagger
 * /api/cart/{id}:
 *   delete:
 *     summary: Delete a cart by ID
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cart deleted successfully
 *       404:
 *         description: Cart not found
 */
router.delete("/:id", cartController.deleteCart);

module.exports = router;
