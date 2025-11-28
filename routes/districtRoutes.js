const express = require("express");
const router = express.Router();
const districtController = require("../controller/districtController");

/**
 * @swagger
 * tags:
 *   name: District
 *   description: District management
 */

/**
 * @swagger
 * /api/district:
 *   post:
 *     summary: Create a new district
 *     tags: [District]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - region_id
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Mirzo Ulugbek"
 *               region_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: District created
 *       400:
 *         description: Validation error
 */
router.post("/", districtController.createDistrict);

/**
 * @swagger
 * /api/district:
 *   get:
 *     summary: Get all districts
 *     tags: [District]
 *     responses:
 *       200:
 *         description: List of districts
 */
router.get("/", districtController.getAllDistricts);

/**
 * @swagger
 * /api/district/{id}:
 *   get:
 *     summary: Get a single district
 *     tags: [District]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: District data
 *       404:
 *         description: District not found
 */
router.get("/:id", districtController.getDistrictById);

/**
 * @swagger
 * /api/district/{id}:
 *   put:
 *     summary: Update a district
 *     tags: [District]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               region_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: District updated
 *       404:
 *         description: District not found
 */
router.put("/:id", districtController.updateDistrict);

/**
 * @swagger
 * /api/district/{id}:
 *   delete:
 *     summary: Delete a district
 *     tags: [District]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: District deleted
 *       404:
 *         description: District not found
 */
router.delete("/:id", districtController.deleteDistrict);

module.exports = router;