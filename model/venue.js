module.exports = (sequelize, DataTypes) => {
  const Venue = sequelize.define(
    "Venue",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      address: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      location: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      site: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phone: {
        type: DataTypes.STRING, 
        allowNull: false,
      },
      schema: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      region_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      district_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      }
    },
    {
      timestamps: false,
      tableName: "venue",
    }
  );

  Venue.associate = (models) => {
    Venue.belongsTo(models.Region, {
      foreignKey: "region_id",
      as: "region",
    });

    Venue.belongsTo(models.District, {
      foreignKey: "district_id",
      as: "district",
    });

    Venue.hasMany(models.VenueTypes, {
      foreignKey: "venue_id",
      as: "venueTypes",
    });
  };

  return Venue;
};
