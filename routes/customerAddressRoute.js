const express = require("express");
const router = express.Router();
const customerAddressController = require("../controller/customerAddressController");

/**
 * @swagger
 * tags:
 *   name: CustomerAddress
 *   description: Customer address management
 */

/**
 * @swagger
 * /api/customer-address:
 *   post:
 *     summary: Create a new customer address
 *     tags: [CustomerAddress]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - customer_id
 *               - name
 *               - region_id
 *               - district_id
 *               - street
 *               - house
 *             properties:
 *               customer_id:
 *                 type: integer
 *                 example: 1
 *               name:
 *                 type: string
 *                 example: "Mirabbos Akbarov"
 *               region_id:
 *                 type: integer
 *                 example: 2
 *               district_id:
 *                 type: integer
 *                 example: 5
 *               street:
 *                 type: string
 *                 example: "Yunusobod 15"
 *               house:
 *                 type: string
 *                 example: "12A"
 *               flat:
 *                 type: string
 *                 example: "5"
 *               location:
 *                 type: string
 *                 example: "41.2995,69.2401"
 *               post_index:
 *                 type: string
 *                 example: "100100"
 *               info:
 *                 type: string
 *                 example: "Near the park"
 *     responses:
 *       201:
 *         description: Address created successfully
 *       400:
 *         description: Validation error
 */
router.post("/", customerAddressController.createAddress);

/**
 * @swagger
 * /api/customer-address:
 *   get:
 *     summary: Get all customer addresses
 *     tags: [CustomerAddress]
 *     responses:
 *       200:
 *         description: List of addresses
 */
router.get("/", customerAddressController.getAllAddresses);

/**
 * @swagger
 * /api/customer-address/{id}:
 *   get:
 *     summary: Get a single customer address
 *     tags: [CustomerAddress]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Address data
 *       404:
 *         description: Address not found
 */
router.get("/:id", customerAddressController.getAddressById);

/**
 * @swagger
 * /api/customer-address/{id}:
 *   put:
 *     summary: Update a customer address
 *     tags: [CustomerAddress]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               region_id:
 *                 type: integer
 *               district_id:
 *                 type: integer
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: string
 *               location:
 *                 type: string
 *               post_index:
 *                 type: string
 *               info:
 *                 type: string
 *     responses:
 *       200:
 *         description: Address updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Address not found
 */
router.put("/:id", customerAddressController.updateAddress);

/**
 * @swagger
 * /api/customer-address/{id}:
 *   delete:
 *     summary: Delete a customer address
 *     tags: [CustomerAddress]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Address deleted successfully
 *       404:
 *         description: Address not found
 */
router.delete("/:id", customerAddressController.deleteAddress);

module.exports = router;
