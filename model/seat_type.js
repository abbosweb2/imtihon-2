module.exports = (sequelize, DataTypes) => {
  const Seat_type = sequelize.define(
    "Seat_type",
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
    },
    {
      timestamps: false,
    }
  );

  return Seat_type;
};
