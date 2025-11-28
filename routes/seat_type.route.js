const express = require("express");
const router = express.Router();

const {
  getSeatTypes,
  createSeatType,
  updateSeatType,
  deleteSeatType,
} = require("../controller/seat_type.controller");

/**
 * @swagger
 * tags:
 *   name: Seat_type
 *   description: Seat Type CRUD API
 */

/**
 * @swagger
 * /api/seat_type:
 *   get:
 *     summary: Get all seat types
 *     tags: [Seat_type]
 *     responses:
 *       200:
 *         description: List of seat types
 */
router.get("/", getSeatTypes);

/**
 * @swagger
 * /api/seat_type:
 *   post:
 *     summary: Create new seat type
 *     tags: [Seat_type]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Economy
 *     responses:
 *       201:
 *         description: Seat type created
 */
router.post("/", createSeatType);

/**
 * @swagger
 * /api/seat_type/{name}:
 *   put:
 *     summary: Update seat type by name
 *     tags: [Seat_type]
 *     parameters:
 *       - in: path
 *         name: name
 *         schema:
 *           type: string
 *         required: true
 *         description: Existing seat type name
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Business
 *     responses:
 *       200:
 *         description: Seat type updated
 */
router.put("/:name", updateSeatType);

/**
 * @swagger
 * /api/seat_type/{name}:
 *   delete:
 *     summary: Delete seat type by name
 *     tags: [Seat_type]
 *     parameters:
 *       - in: path
 *         name: name
 *         schema:
 *           type: string
 *         required: true
 *     responses:
 *       200:
 *         description: Seat type deleted
 */
router.delete("/:name", deleteSeatType);

module.exports = router;
