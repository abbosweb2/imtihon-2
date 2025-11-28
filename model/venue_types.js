module.exports = (sequelize, DataTypes) => {
  const VenueTypes = sequelize.define(
    "VenueTypes",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      venue_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      type_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
    },
    {
      timestamps: false,
      tableName: "venue_types",
    }
  );

  VenueTypes.associate = (models) => {
    VenueTypes.belongsTo(models.Venue, { foreignKey: "venue_id", as: "venue" });
    VenueTypes.belongsTo(models.Types, { foreignKey: "type_id", as: "type" });
  };

  return VenueTypes;
};
