module.exports = (sequelize, DataTypes) => {
  const Ticket = sequelize.define(
    "Ticket",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      event_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      seat_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      price: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      service_fee: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      status_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      ticket_type: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      customer_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
    },
    {
      timestamps: false,
      tableName: "tickets", // kichik harf bilan
    }
  );

  Ticket.associate = (models) => {
    Ticket.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "customer",
    });

    Ticket.belongsTo(models.Seat, {
      foreignKey: "seat_id",
      as: "seat",
    });

    Ticket.belongsTo(models.ticed_status, {
      foreignKey: "status_id",
      as: "status",
    });
  };

  return Ticket;
};
