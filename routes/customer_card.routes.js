const express = require("express");
const router = express.Router();
const {
  getCustomerCards,
  getCustomerCardById,
  createCustomerCard,
  updateCustomerCard,
  deleteCustomerCard,
} = require("../controller/customer_card.controller");

/**
 * @swagger
 * tags:
 *   name: CustomerCard
 *   description: Customer Card CRUD API
 */

// CREATE
/**
 * @swagger
 * /api/customer_card:
 *   post:
 *     summary: Create customer card
 *     tags: [CustomerCard]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: string
 *               month:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_main:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Customer card created
 */
router.post("/", createCustomerCard);

// GET all
/**
 * @swagger
 * /api/customer_card:
 *   get:
 *     summary: Get all customer cards
 *     tags: [CustomerCard]
 *     responses:
 *       200:
 *         description: List of customer cards
 */
router.get("/", getCustomerCards);

// GET by ID
/**
 * @swagger
 * /api/customer_card/{id}:
 *   get:
 *     summary: Get customer card by ID
 *     tags: [CustomerCard]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Customer card found
 *       404:
 *         description: Not found
 */
router.get("/:id", getCustomerCardById);

// UPDATE
/**
 * @swagger
 * /api/customer_card/{id}:
 *   put:
 *     summary: Update customer card
 *     tags: [CustomerCard]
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
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: string
 *               month:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_main:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Customer card updated
 */
router.put("/:id", updateCustomerCard);

// DELETE
/**
 * @swagger
 * /api/customer_card/{id}:
 *   delete:
 *     summary: Delete customer card
 *     tags: [CustomerCard]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Customer card deleted
 */
router.delete("/:id", deleteCustomerCard);

module.exports = router;
