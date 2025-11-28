const express = require("express");
const router = express.Router();

const {
  getTypes,
  createTypes,
  updateTypes,
  deleteTypes,
} = require("../controller/types.controller");

/**
 * @swagger
 * tags:
 *   name: Types
 *   description: Types CRUD API
 */

/**
 * @swagger
 * /api/types:
 *   get:
 *     summary: Get all types
 *     tags: [Types]
 *     responses:
 *       200:
 *         description: List of types
 */
router.get("/", getTypes);

/**
 * @swagger
 * /api/types:
 *   post:
 *     summary: Create new type
 *     tags: [Types]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Electronics
 *     responses:
 *       201:
 *         description: Type created
 */
router.post("/", createTypes);

/**
 * @swagger
 * /api/types/{name}:
 *   put:
 *     summary: Update type by name
 *     tags: [Types]
 *     parameters:
 *       - in: path
 *         name: name
 *         schema:
 *           type: string
 *         required: true
 *         description: Current type name
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Home Appliances
 *     responses:
 *       200:
 *         description: Type updated
 */
router.put("/:name", updateTypes);

/**
 * @swagger
 * /api/types/{name}:
 *   delete:
 *     summary: Delete type by name
 *     tags: [Types]
 *     parameters:
 *       - in: path
 *         name: name
 *         schema:
 *           type: string
 *         required: true
 *     responses:
 *       200:
 *         description: Type deleted
 */
router.delete("/:name", deleteTypes);

module.exports = router;
