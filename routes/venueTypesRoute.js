// const express = require("express");
// const router = express.Router();
// const {
//   create,
//   getAll,
//   getOne,
//   update,
//   remove,
// } = require("../controller/venueTypesController");

// /**
//  * @swagger
//  * tags:
//  *   - name: VenueTypes
//  *     description: "Venuelarga tur (type) biriktirish: Cinema, Theater, Stadium"
//  */

// /**
//  * @swagger
//  * components:
//  *   schemas:
//  *     VenueType:
//  *       type: object
//  *       required:
//  *         - venue_id
//  *         - type_id
//  *       properties:
//  *         venue_id:
//  *           type: integer
//  *           description: "Venue jadvalidagi ID"
//  *           example: 3
//  *         type_id:
//  *           type: integer
//  *           description: "Types jadvalidagi ID (masalan: 1=Concert, 2=Cinema, 3=Theater)"
//  *           example: 5
//  *         createdAt:
//  *           type: string
//  *           format: date-time
//  *         updatedAt:
//  *           type: string
//  *           format: date-time
//  *     VenueTypeResponse:
//  *       type: object
//  *       properties:
//  *         success:
//  *           type: boolean
//  *         message:
//  *           type: string
//  *         data:
//  *           $ref: '#/components/schemas/VenueType'
//  *     VenueTypeListResponse:
//  *       type: object
//  *       properties:
//  *         success:
//  *           type: boolean
//  *         data:
//  *           type: array
//  *           items:
//  *             $ref: '#/components/schemas/VenueType'
//  */

// /**
//  * @swagger
//  * /api/venue-types:
//  *   post:
//  *     summary: "Yangi venue-type bog‘lanish yaratish"
//  *     tags: [VenueTypes]
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             required:
//  *               - venue_id
//  *               - type_id
//  *             properties:
//  *               venue_id:
//  *                 type: integer
//  *                 example: 7
//  *               type_id:
//  *                 type: integer
//  *                 example: 2
//  *     responses:
//  *       201:
//  *         description: "Muvaffaqiyatli yaratildi"
//  *         content:
//  *           application/json:
//  *             schema:
//  *               $ref: '#/components/schemas/VenueTypeResponse'
//  *       400:
//  *         description: "Bog‘lanish allaqachon mavjud"
//  *       500:
//  *         description: "Server xatosi"
//  */
// router.post("/", create);

// /**
//  * @swagger
//  * /api/venue-types:
//  *   get:
//  *     summary: "Barcha venue-type bog‘lanishlar ro‘yxati"
//  *     tags: [VenueTypes]
//  *     responses:
//  *       200:
//  *         description: "Muvaffaqiyatli"
//  *         content:
//  *           application/json:
//  *             schema:
//  *               $ref: '#/components/schemas/VenueTypeListResponse'
//  *       500:
//  *         description: "Server xatosi"
//  */
// router.get("/", getAll);

// /**
//  * @swagger
//  * /api/venue-types/{venue_id}/{type_id}:
//  *   get:
//  *     summary: "Bitta venue-type bog‘lanishini olish"
//  *     tags: [VenueTypes]
//  *     parameters:
//  *       - in: path
//  *         name: venue_id
//  *         required: true
//  *         schema:
//  *           type: integer
//  *         description: "Venue ID"
//  *       - in: path
//  *         name: type_id
//  *         required: true
//  *         schema:
//  *           type: integer
//  *         description: "Type ID"
//  *     responses:
//  *       200:
//  *         description: "Topildi"
//  *         content:
//  *           application/json:
//  *             schema:
//  *               $ref: '#/components/schemas/VenueTypeResponse'
//  *       404:
//  *         description: "Topilmadi"
//  *       500:
//  *         description: "Server xatosi"
//  */
// router.get("/:venue_id/:type_id", getOne);

// /**
//  * @swagger
//  * /api/venue-types/{venue_id}/{type_id}:
//  *   put:
//  *     summary: "VenueType bog‘lanishini yangilash (faqat type_id)"
//  *     tags: [VenueTypes]
//  *     parameters:
//  *       - in: path
//  *         name: venue_id
//  *         required: true
//  *         schema:
//  *           type: integer
//  *       - in: path
//  *         name: type_id
//  *         required: true
//  *         schema:
//  *           type: integer
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             properties:
//  *               new_type_id:
//  *                 type: integer
//  *                 example: 9
//  *     responses:
//  *       200:
//  *         description: "Yangilandi"
//  *         content:
//  *           application/json:
//  *             schema:
//  *               $ref: '#/components/schemas/VenueTypeResponse'
//  *       400:
//  *         description: "Duplicate bog‘lanish"
//  *       404:
//  *         description: "Topilmadi"
//  *       500:
//  *         description: "Server xatosi"
//  */
// router.put("/:venue_id/:type_id", update);

// /**
//  * @swagger
//  * /api/venue-types/{venue_id}/{type_id}:
//  *   delete:
//  *     summary: "VenueType bog‘lanishini o‘chirish"
//  *     tags: [VenueTypes]
//  *     parameters:
//  *       - in: path
//  *         name: venue_id
//  *         required: true
//  *         schema:
//  *           type: integer
//  *       - in: path
//  *         name: type_id
//  *         required: true
//  *         schema:
//  *           type: integer
//  *     responses:
//  *       200:
//  *         description: "Muvaffaqiyatli o‘chirildi"
//  *       404:
//  *         description: "Topilmadi"
//  *       500:
//  *         description: "Server xatosi"
//  */
// router.delete("/:venue_id/:type_id", remove);

// module.exports = router;
