module.exports = (sequelize, DataTypes) => {
  const VenuePhoto = sequelize.define(
    "VenuePhoto",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      venue_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      url: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      timestamps: false,
      tableName: "venue_photos", // jadval nomi
    }
  );

  VenuePhoto.associate = (models) => {
    // VenuePhoto har doim bitta Venue ga tegishli
    VenuePhoto.belongsTo(models.Venue, {
      foreignKey: "venue_id",
      as: "venue",
    });
  };

  return VenuePhoto;
};
