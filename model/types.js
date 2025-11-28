module.exports = (sequelize, DataTypes) => {
  const Types = sequelize.define(
    "Types",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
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

  Types.associate = (models) => {
    Types.hasMany(models.VenueTypes, {
      foreignKey: "type_id",
      as: "venueTypes",
    });
  };

  return Types;
};
