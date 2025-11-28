const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../config/database");

// Model import qilish
const PaymentMethodModel = require("./payment_method");
const DeliveryMethodModel = require("./delivery_method.model");
const ticed_statusModel = require("./ticked_status");
const regionModel = require("./region");
const TypesModel = require("./types");
const LangModel = require("./lang");
const Seat_typeModel = require("./seat_type");
const customerModel = require("./customer");
const customerCardModel = require("./customer_card");
const customerAdressModel = require("./customer_addres");
const DistrictModel = require("./district");
const human_categoryModel = require("./human_category");
const venueModel = require("./venue");
const seatModel = require("./seat");
const cartModel = require("./cart");
const TickedModel = require("./ticket");
const CartItemModel = require("./cart_item");
const VenuePhotoModel = require("./venue.photo");
const EventTypeModel = require("./event_type");
const eventModel = require("./event");
const bookingModel = require("./booking");
const venueEventModel = require("./venue_types");
const adminModel = require("./admin");

// Model yaratish
const PaymentMethod = PaymentMethodModel(sequelize, DataTypes);
const DeliveryMethod = DeliveryMethodModel(sequelize, DataTypes);
const ticed_status = ticed_statusModel(sequelize, DataTypes);
const Region = regionModel(sequelize, DataTypes);
const Types = TypesModel(sequelize, DataTypes);
const Lang = LangModel(sequelize, DataTypes);
const Seat_type = Seat_typeModel(sequelize, DataTypes);
const Customer = customerModel(sequelize, DataTypes);
const CustomerCard = customerCardModel(sequelize, DataTypes);
const CustomerAdress = customerAdressModel(sequelize, DataTypes);
const District = DistrictModel(sequelize, DataTypes);
const HumanCategory = human_categoryModel(sequelize, DataTypes);
const Venue = venueModel(sequelize, DataTypes);
const Seat = seatModel(sequelize, DataTypes);
const Cart = cartModel(sequelize, DataTypes);
const Ticket = TickedModel(sequelize, DataTypes);
const CartItem = CartItemModel(sequelize, DataTypes);
const VenuePhoto = VenuePhotoModel(sequelize, DataTypes);
const EventType = EventTypeModel(sequelize, DataTypes);
const Event = eventModel(sequelize, DataTypes);
const Booking = bookingModel(sequelize, DataTypes);
const VenueTypes = venueEventModel(sequelize, DataTypes);
const User = adminModel(sequelize, DataTypes);

if (Venue.associate) Venue.associate({ VenueTypes, Region, District });
if (VenueTypes.associate) VenueTypes.associate({ Venue, Types });
if (Ticket.associate) Ticket.associate({ Customer, Seat, ticed_status });
if (CartItem.associate) CartItem.associate({ Cart, Ticket });
if (Cart.associate) Cart.associate({ CartItem, Customer });
if (Customer.associate) Customer.associate({ Lang, HumanCategory , CartItem});
if (CustomerCard.associate) CustomerCard.associate({ Customer });
if (CustomerAdress.associate) CustomerAdress.associate({ Customer });
if (Booking.associate) Booking.associate({ Ticket, PaymentMethod, DeliveryMethod, Cart });

// Modellarni eksport qilish
module.exports = {
  PaymentMethod,
  DeliveryMethod,
  ticed_status,
  Region,
  Types,
  Lang,
  Seat_type,
  Customer,
  CustomerCard,
  CustomerAdress,
  District,
  HumanCategory,
  Venue,
  Seat,
  Cart,
  Ticket,
  CartItem,
  VenuePhoto,
  EventType,
  Event,
  Booking,
  VenueTypes,
  User,
  sequelize,
};
