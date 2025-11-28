const express = require("express");
const router = express.Router();

const {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
} = require("../controller/ticketController");

/**
 * @swagger
 * tags:
 *   name: Ticket
 *   description: Ticket CRUD API
 */

// CREATE Ticket
/**
 * @swagger
 * /api/ticket:
 *   post:
 *     summary: Create Ticket
 *     tags: [Ticket]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *               event_id:
 *                 type: integer
 *               seat_id:
 *                 type: integer
 *               price:
 *                 type: integer
 *               service_fee:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *               ticket_type:
 *                 type: string
 *     responses:
 *       201:
 *         description: Ticket created
 */
router.post("/", createTicket);

// GET all
/**
 * @swagger
 * /api/ticket:
 *   get:
 *     summary: Get all tickets (JOIN with customer, event, seat, status)
 *     tags: [Ticket]
 *     responses:
 *       200:
 *         description: List of tickets
 */
router.get("/", getTickets);

// GET by ID
/**
 * @swagger
 * /api/ticket/{id}:
 *   get:
 *     summary: Get ticket by ID (JOIN with relations)
 *     tags: [Ticket]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Ticket found
 *       404:
 *         description: Ticket not found
 */
router.get("/:id", getTicketById);

// UPDATE
/**
 * @swagger
 * /api/ticket/{id}:
 *   put:
 *     summary: Update ticket
 *     tags: [Ticket]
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
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *               event_id:
 *                 type: integer
 *               seat_id:
 *                 type: integer
 *               price:
 *                 type: integer
 *               service_fee:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *               ticket_type:
 *                 type: string
 *     responses:
 *       200:
 *         description: Ticket updated
 */
router.put("/:id", updateTicket);

// DELETE
/**
 * @swagger
 * /api/ticket/{id}:
 *   delete:
 *     summary: Delete ticket
 *     tags: [Ticket]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Ticket deleted
 */
router.delete("/:id", deleteTicket);

module.exports = router;
