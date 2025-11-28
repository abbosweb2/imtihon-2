const router = require("express").Router();
const seatController = require("../controller/seatController");

/**
 * @swagger
 * tags:
 *   name: Seat
 *   description: Seat management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Seat:
 *       type: object
 *       required:
 *         - sector
 *         - row_number
 *         - number
 *         - venue_id
 *         - seat_type_id
 *       properties:
 *         sector:
 *           type: string
 *         row_number:
 *           type: string
 *         number:
 *           type: string
 *         venue_id:
 *           type: integer
 *         seat_type_id:
 *           type: integer
 *         location_in_schema:
 *           type: boolean
 */

//
// CREATE
//
/**
 * @swagger
 * /api/seat:
 *   post:
 *     summary: Create a new seat
 *     tags: [Seat]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/Seat"
 *     responses:
 *       201:
 *         description: Created
 */
router.post("/", seatController.createSeat);

//
// GET ALL
//
/**
 * @swagger
 * /api/seat:
 *   get:
 *     summary: Get all seats
 *     tags: [Seat]
 *     responses:
 *       200:
 *         description: List of seats
 */
router.get("/", seatController.getSeats);

//
// GET BY ID
//
/**
 * @swagger
 * /api/seat/{id}:
 *   get:
 *     summary: Get seat by ID
 *     tags: [Seat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: One seat
 *       404:
 *         description: Not found
 */
router.get("/:id", seatController.getSeatById);

//
// UPDATE
//
/**
 * @swagger
 * /api/seat/{id}:
 *   put:
 *     summary: Update seat by ID
 *     tags: [Seat]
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
 *             $ref: "#/components/schemas/Seat"
 *     responses:
 *       200:
 *         description: Updated
 *       404:
 *         description: Not found
 */
router.put("/:id", seatController.updateSeat);

//
// DELETE
//
/**
 * @swagger
 * /api/seat/{id}:
 *   delete:
 *     summary: Delete seat by ID
 *     tags: [Seat]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete("/:id", seatController.deleteSeat);

module.exports = router;
