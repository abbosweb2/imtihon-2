const router = require("express").Router();
const venueController = require("../controller/venueController");

/**
 * @swagger
 * tags:
 *   name: Venue
 *   description: Venue management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Venue:
 *       type: object
 *       required:
 *         - address
 *         - location
 *         - site
 *         - phone
 *         - schema
 *       properties:
 *         address:
 *           type: string
 *         location:
 *           type: string
 *         site:
 *           type: string
 *         phone:
 *           type: number
 *         schema:
 *           type: string
 *         region_id:
 *           type: number
 *         district_id:
 *           type: number
 */

//
// CREATE VENUE
//
/**
 * @swagger
 * /api/venue:
 *   post:
 *     summary: Create new venue
 *     tags: [Venue]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/Venue"
 *     responses:
 *       201:
 *         description: Created
 */
router.post("/", venueController.createVenue);

//
// GET ALL
//
/**
 * @swagger
 * /api/venue:
 *   get:
 *     summary: Get all venues
 *     tags: [Venue]
 *     responses:
 *       200:
 *         description: List of venues
 */
router.get("/", venueController.getVenues);

//
// GET BY ID
//
/**
 * @swagger
 * /api/venue/{id}:
 *   get:
 *     summary: Get venue by ID
 *     tags: [Venue]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: One venue
 *       404:
 *         description: Not found
 */
router.get("/:id", venueController.getVenueById);

//
// UPDATE
//
/**
 * @swagger
 * /api/venue/{id}:
 *   put:
 *     summary: Update venue by ID
 *     tags: [Venue]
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
 *             $ref: "#/components/schemas/Venue"
 *     responses:
 *       200:
 *         description: Updated
 *       404:
 *         description: Not found
 */
router.put("/:id", venueController.updateVenue);

//
// DELETE
//
/**
 * @swagger
 * /api/venue/{id}:
 *   delete:
 *     summary: Delete venue by ID
 *     tags: [Venue]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete("/:id", venueController.deleteVenue);

module.exports = router;
