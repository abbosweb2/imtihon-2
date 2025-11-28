const router = require("express").Router();
const eventTypeController = require("../controller/eventTypeController");

/**
 * @swagger
 * tags:
 *   name: EventType
 *   description: EventType management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     EventType:
 *       type: object
 *       required:
 *         - id
 *         - name
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the event type
 *         parent_event_type_id:
 *           type: string
 *           description: ID of parent event type (nullable)
 */

//
// CREATE EVENT TYPE
//
/**
 * @swagger
 * /api/event-types:
 *   post:
 *     summary: Create a new event type
 *     tags: [EventType]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/EventType"
 *     responses:
 *       201:
 *         description: Event type created
 */
router.post("/", eventTypeController.createEventType);

//
// GET ALL
//
/**
 * @swagger
 * /api/event-types:
 *   get:
 *     summary: Get all event types
 *     tags: [EventType]
 *     responses:
 *       200:
 *         description: List of event types
 */
router.get("/", eventTypeController.getAllEventTypes);

//
// GET BY ID
//
/**
 * @swagger
 * /api/event-types/{id}:
 *   get:
 *     summary: Get event type by ID
 *     tags: [EventType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: EventType ID
 *     responses:
 *       200:
 *         description: Event type object
 *       404:
 *         description: Not found
 */
router.get("/:id", eventTypeController.getEventTypeById);

//
// UPDATE
//
/**
 * @swagger
 * /api/event-types/{id}:
 *   put:
 *     summary: Update event type by ID
 *     tags: [EventType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: EventType ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/EventType"
 *     responses:
 *       200:
 *         description: Event type updated
 *       404:
 *         description: Not found
 */
router.put("/:id", eventTypeController.updateEventType);

//
// DELETE
//
/**
 * @swagger
 * /api/event-types/{id}:
 *   delete:
 *     summary: Delete event type by ID
 *     tags: [EventType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: EventType ID
 *     responses:
 *       200:
 *         description: Event type deleted
 *       404:
 *         description: Not found
 */
router.delete("/:id", eventTypeController.deleteEventType);

module.exports = router;
