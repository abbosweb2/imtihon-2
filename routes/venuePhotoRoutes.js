const router = require("express").Router();
const venuePhotoController = require("../controller/venuePhotoController");

/**
 * @swagger
 * tags:
 *   name: VenuePhoto
 *   description: VenuePhoto management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     VenuePhoto:
 *       type: object
 *       required:
 *         - venue_id
 *         - url
 *       properties:
 *         venue_id:
 *           type: integer
 *           description: ID of the venue
 *         url:
 *           type: string
 *           description: Photo URL
 */

// CREATE VenuePhoto
/**
 * @swagger
 * /api/venue-photos:
 *   post:
 *     summary: Create new venue photo
 *     tags: [VenuePhoto]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/VenuePhoto"
 *     responses:
 *       201:
 *         description: Created
 */
router.post("/", venuePhotoController.createVenuePhoto);

// GET ALL VenuePhotos
/**
 * @swagger
 * /api/venue-photos:
 *   get:
 *     summary: Get all venue photos
 *     tags: [VenuePhoto]
 *     responses:
 *       200:
 *         description: List of venue photos
 */
router.get("/", venuePhotoController.getAllVenuePhotos);

// GET VenuePhoto BY ID
/**
 * @swagger
 * /api/venue-photos/{id}:
 *   get:
 *     summary: Get venue photo by ID
 *     tags: [VenuePhoto]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: One venue photo
 *       404:
 *         description: Not found
 */
router.get("/:id", venuePhotoController.getVenuePhotoById);

// UPDATE VenuePhoto
/**
 * @swagger
 * /api/venue-photos/{id}:
 *   put:
 *     summary: Update venue photo by ID
 *     tags: [VenuePhoto]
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
 *             $ref: "#/components/schemas/VenuePhoto"
 *     responses:
 *       200:
 *         description: Updated
 *       404:
 *         description: Not found
 */
router.put("/:id", venuePhotoController.updateVenuePhoto);

// DELETE VenuePhoto
/**
 * @swagger
 * /api/venue-photos/{id}:
 *   delete:
 *     summary: Delete venue photo by ID
 *     tags: [VenuePhoto]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete("/:id", venuePhotoController.deleteVenuePhoto);

module.exports = router;
