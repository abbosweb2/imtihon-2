module.exports = (sequelize, DataTypes) => {
  const Booking = sequelize.define(
    "Booking",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      cart_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      ticket_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      payment_method_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      delivery_method_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      discount_coupon: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      finished: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: "booking",
      timestamps: false,
      freezeTableName: true,
    }
  );

  Booking.associate = (models) => {
    Booking.belongsTo(models.Ticket, { foreignKey: "ticket_id", as: "ticket" });
    Booking.belongsTo(models.PaymentMethod, { foreignKey: "payment_method_id", as: "paymentMethod" });
    Booking.belongsTo(models.DeliveryMethod, { foreignKey: "delivery_method_id", as: "deliveryMethod" });
    Booking.belongsTo(models.Cart, { foreignKey: "cart_id", as: "cart" });
  };

  return Booking;
};
