const express = require("express");
const cors = require("cors");
const { sequelize } = require("./model");

// Routes (hammasi joyida)
const paymentMethodRoutes = require("./routes/payment_method.route");
const deliveryMethodRoutes = require("./routes/delivery_method.route");
const ticked_statusRoutes = require("./routes/ticked_status.route");
const regionRoutes = require("./routes/region.route");
const typesRoutes = require("./routes/types.route");
const langRoutes = require("./routes/lang.route");
const seat_typeRoutes = require("./routes/seat_type.route");
const customerRoutes = require("./routes/customer.route");
const customerCardRoutes = require("./routes/customer_card.routes");
const customeradressRoutes = require("./routes/customerAddressRoute");
const districtRoutes = require("./routes/districtRoutes");
const human_categoryRoutes = require("./routes/humanCategoryRoute");
const venueRoutes = require("./routes/venueRoute");
const seatRoutes = require("./routes/seatRoute");
const cartRoutes = require("./routes/cartRoute");
const tickedRoutes = require("./routes/ticket.routes");
const cart_itemRoutes = require("./routes/cart_item.routes");
const venuePhotoRoutes = require("./routes/venuePhotoRoutes");
const eventTypeRoutes = require("./routes/eventTypeRoutes");
const eventRoutes = require("./routes/eventRoutes");
const bookingRoutes = require("./routes/bookingRoute");
const adminAuthRoutes = require("./routes/admin.route");
// const venueEventRoutes = require("./routes/venueTypesRoute");

const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/payment-methods", paymentMethodRoutes);
app.use("/api/delivery-methods", deliveryMethodRoutes);
app.use("/api/ticked_status", ticked_statusRoutes);
app.use("/api/region", regionRoutes);
app.use("/api/types", typesRoutes);
app.use("/api/lang", langRoutes);
app.use("/api/seat_type", seat_typeRoutes);
app.use("/api/customer", customerRoutes);
app.use("/api/customer_card", customerCardRoutes);
app.use("/api/customer-address", customeradressRoutes);
app.use("/api/district", districtRoutes);
app.use("/api/human-category", human_categoryRoutes);
app.use("/api/venue", venueRoutes);
app.use("/api/seat", seatRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/ticket", tickedRoutes);
app.use("/api/cart-items", cart_itemRoutes);
app.use("/api/venue-photos", venuePhotoRoutes);
app.use("/api/event-types", eventTypeRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api/users", adminAuthRoutes);
// app.use("/api/venue-types", venueEventRoutes);

// Swagger
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Ticket Booking API",
      version: "1.0.0",
      description: "To‘liq ticket booking tizimi API",
    },
    servers: [{ url: "http://localhost:3000" }],
  },
  apis: ["./routes/*.js"],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.get("/", (req, res) => {
  res.send("Server ishlayapti! Swagger: /api-docs");
});

// DATABASE — faqat ulanish, sync yo‘q!
async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Database muvaffaqiyatli ulandi!");

    await sequelize.sync({ alter: true });
    console.log("Barcha jadval(lar) sync qilindi!");

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server http://localhost:${PORT} da ishlayapti`);
      console.log(`Swagger: http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    console.error("Database ulanmadi:", error);
    process.exit(1);
  }
}

startServer();
