const express = require("express");
const router = express.Router();

const {
  getLangs,
  createLang,
  updateLang,
  deleteLang,
} = require("../controller/lang.controller");

/**
 * @swagger
 * tags:
 *   name: Lang
 *   description: Lang CRUD API
 */

/**
 * @swagger
 * /api/lang:
 *   get:
 *     summary: Get all languages
 *     tags: [Lang]
 *     responses:
 *       200:
 *         description: List of languages
 */
router.get("/", getLangs);

/**
 * @swagger
 * /api/lang:
 *   post:
 *     summary: Create new language
 *     tags: [Lang]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: English
 *     responses:
 *       201:
 *         description: Language created
 */
router.post("/", createLang);

/**
 * @swagger
 * /api/lang/{name}:
 *   put:
 *     summary: Update language by name
 *     tags: [Lang]
 *     parameters:
 *       - in: path
 *         name: name
 *         schema:
 *           type: string
 *         required: true
 *         description: Existing language name
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Uzbek
 *     responses:
 *       200:
 *         description: Language updated
 */
router.put("/:name", updateLang);

/**
 * @swagger
 * /api/lang/{name}:
 *   delete:
 *     summary: Delete language by name
 *     tags: [Lang]
 *     parameters:
 *       - in: path
 *         name: name
 *         schema:
 *           type: string
 *         required: true
 *     responses:
 *       200:
 *         description: Language deleted
 */
router.delete("/:name", deleteLang);

module.exports = router;
