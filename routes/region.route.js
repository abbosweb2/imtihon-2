const express = require("express");
const router = express.Router();

const {
  getRegions,
  createRegion,
  updateRegion,
  deleteRegion,
} = require("../controller/region.controller");

/**
 * @swagger
 * tags:
 *   name: Region
 *   description: Region CRUD API
 */

/**
 * @swagger
 * /api/region:
 *   get:
 *     summary: Get all regions
 *     tags: [Region]
 *     responses:
 *       200:
 *         description: List of regions
 */
router.get("/", getRegions);

/**
 * @swagger
 * /api/region:
 *   post:
 *     summary: Create new region
 *     tags: [Region]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Tashkent
 *     responses:
 *       201:
 *         description: Region created
 */
router.post("/", createRegion);

/**
 * @swagger
 * /api/region/{name}:
 *   put:
 *     summary: Update region by name
 *     tags: [Region]
 *     parameters:
 *       - in: path
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *         description: Current region name
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Samarkand
 *     responses:
 *       200:
 *         description: Region updated
 */
router.put("/:name", updateRegion);

/**
 * @swagger
 * /api/region/{name}:
 *   delete:
 *     summary: Delete region by name
 *     tags: [Region]
 *     parameters:
 *       - in: path
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Region deleted
 */
router.delete("/:name", deleteRegion);

module.exports = router;
