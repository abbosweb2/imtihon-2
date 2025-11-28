const express = require("express");
const router = express.Router();

const {
  getTicked_status,
  getTicked_statusById,
  createTicked_status,
  updateTicked_status,
  deleteTicked_status,
} = require("../controller/ticed_status.controller");

/**
 * @swagger
 * tags:
 *   name: TickedStatus
 *   description: Ticked status APIs
 */

/**
 * @swagger
 * /api/ticked_status:
 *   get:
 *     summary: Get all ticked statuses
 *     tags: [TickedStatus]
 *     responses:
 *       200:
 *         description: List of all ticked statuses
 */
router.get("/", getTicked_status);

/**
 * @swagger
 * /api/ticked_status/{id}:
 *   get:
 *     summary: Get ticked status by ID
 *     tags: [TickedStatus]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Ticked status found
 *       404:
 *         description: Not found
 */
router.get("/:id", getTicked_statusById);

/**
 * @swagger
 * /api/ticked_status:
 *   post:
 *     summary: Create new ticked status
 *     tags: [TickedStatus]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Active
 *     responses:
 *       201:
 *         description: Created successfully
 *       400:
 *         description: Validation error
 */
router.post("/", createTicked_status);

/**
 * @swagger
 * /api/ticked_status/{id}:
 *   put:
 *     summary: Update ticked status
 *     tags: [TickedStatus]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Completed
 *     responses:
 *       200:
 *         description: Updated successfully
 *       404:
 *         description: Not found
 */
router.put("/:id", updateTicked_status);

/**
 * @swagger
 * /api/ticked_status/{id}:
 *   delete:
 *     summary: Delete ticked status
 *     tags: [TickedStatus]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Deleted successfully
 *       404:
 *         description: Not found
 */
router.delete("/:id", deleteTicked_status);

module.exports = router;
