// routes/cart_item.routes.js
const express = require("express");
const router = express.Router();
const cartItemController = require("../controller/cart_item.controller");

/**
 * @swagger
 * tags:
 *   name: CartItems
 *   description: CartItem CRUD operations
 */

/**
 * @swagger
 * /api/cart-items:
 *   post:
 *     summary: Create a new CartItem
 *     tags: [CartItems]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ticket_id:
 *                 type: integer
 *                 example: 1
 *               cart_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: CartItem created successfully
 */
router.post("/", cartItemController.createCartItem);

/**
 * @swagger
 * /api/cart-items:
 *   get:
 *     summary: Get all CartItems
 *     tags: [CartItems]
 *     responses:
 *       200:
 *         description: List of CartItems
 */
router.get("/", cartItemController.getAllCartItems);

/**
 * @swagger
 * /api/cart-items/{id}:
 *   get:
 *     summary: Get CartItem by ID
 *     tags: [CartItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: CartItem ID
 *     responses:
 *       200:
 *         description: CartItem details
 */
router.get("/:id", cartItemController.getCartItemById);

/**
 * @swagger
 * /api/cart-items/{id}:
 *   put:
 *     summary: Update a CartItem by ID
 *     tags: [CartItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: CartItem ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ticket_id:
 *                 type: integer
 *                 example: 2
 *               cart_id:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       200:
 *         description: CartItem updated successfully
 */
router.put("/:id", cartItemController.updateCartItem);

/**
 * @swagger
 * /api/cart-items/{id}:
 *   delete:
 *     summary: Delete a CartItem by ID
 *     tags: [CartItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: CartItem ID
 *     responses:
 *       200:
 *         description: CartItem deleted successfully
 */
router.delete("/:id", cartItemController.deleteCartItem);

module.exports = router;
