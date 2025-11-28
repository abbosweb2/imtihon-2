module.exports = (sequelize, DataTypes) => {
  const Seat = sequelize.define(
    "Seat",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      sector: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      row_number: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      number: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      venue_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      seat_type_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      location_in_schema: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      timestamps: false,
      tableName: "seat",
    }
  );

Seat.associate = (models) => {
  // Agar Seat venue bilan bog‘lanadi:
  Seat.belongsTo(models.Venue, {
    foreignKey: "venue_id",
    as: "venue",
  });

  // Agar Seat seat_type bilan bog‘lanadi:
  Seat.belongsTo(models.Seat_type, {
    foreignKey: "seat_type_id",
    as: "seat_type",
  });
};


  return Seat;
};
