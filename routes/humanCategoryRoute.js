const router = require("express").Router();
const venueTypesController = require("../controller/venueTypesController");

/**
 * @swagger
 * tags:
 *   - name: VenueTypes
 *     description: Venuelarga tur (type) biriktirish
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     VenueType:
 *       type: object
 *       required:
 *         - venue_id
 *         - type_id
 *       properties:
 *         venue_id:
 *           type: integer
 *           example: 1
 *         type_id:
 *           type: integer
 *           example: 1
 */

/**
 * @swagger
 * /api/venue-types:
 *   post:
 *     summary: Yangi venue-type bog‘lanish yaratish
 *     tags: [VenueTypes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/VenueType'
 *     responses:
 *       201:
 *         description: Bog‘lanish yaratildi
 *       400:
 *         description: Bog‘lanish allaqachon mavjud
 */
router.post("/", venueTypesController.create);

/**
 * @swagger
 * /api/venue-types:
 *   get:
 *     summary: Barcha venue-type bog‘lanishlar ro‘yxati
 *     tags: [VenueTypes]
 *     responses:
 *       200:
 *         description: Muvaffaqiyatli
 */
router.get("/", venueTypesController.getAll);

/**
 * @swagger
 * /api/venue-types/{venue_id}/{type_id}:
 *   get:
 *     summary: Bitta bog‘lanishni olish
 *     tags: [VenueTypes]
 *     parameters:
 *       - in: path
 *         name: venue_id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: type_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Topildi
 *       404:
 *         description: Topilmadi
 */
router.get("/:venue_id/:type_id", venueTypesController.getOne);

/**
 * @swagger
 * /api/venue-types/{venue_id}/{type_id}:
 *   put:
 *     summary: VenueType bog‘lanishini yangilash
 *     tags: [VenueTypes]
 *     parameters:
 *       - in: path
 *         name: venue_id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: type_id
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
 *               new_type_id:
 *                 type: integer
 *                 example: 9
 *     responses:
 *       200:
 *         description: Yangilandi
 */
router.put("/:venue_id/:type_id", venueTypesController.update);

/**
 * @swagger
 * /api/venue-types/{venue_id}/{type_id}:
 *   delete:
 *     summary: VenueType bog‘lanishini o‘chirish
 *     tags: [VenueTypes]
 *     parameters:
 *       - in: path
 *         name: venue_id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: type_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: O‘chirildi
 */
router.delete("/:venue_id/:type_id", venueTypesController.remove);

module.exports = router;
