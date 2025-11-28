module.exports = (sequelize, DataTypes) => {
  const Event = sequelize.define(
    "Event",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      photo: {
        type: DataTypes.STRING(500),
        allowNull: false,
      },
      start_date: {
        type: DataTypes.DATEONLY, 
        allowNull: true,
      },
      start_time: {
        type: DataTypes.TIME, 
        allowNull: false,
      },
      finish_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      finish_time: {
        type: DataTypes.TIME,
        allowNull: false,
      },
      info: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      event_type_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      human_category_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      venue_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      lang_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      customer_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      release_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
    },
    {
      tableName: "event",
      timestamps: false, 
      underscored: true,  
    }
  );

  Event.associate = (models) => {
    Event.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "customer",
    });

    Event.belongsTo(models.EventType, {
      foreignKey: "event_type_id",
      as: "eventType",
    });

    Event.belongsTo(models.HumanCategory, {
      foreignKey: "human_category_id",
      as: "humanCategory",
    });

    Event.belongsTo(models.Venue, {
      foreignKey: "venue_id",
      as: "venue",
    });

    // Event.belongsTo(models.Language, {
    //   foreignKey: "lang_id",
    //   as: "language",
    // });
  };

  return Event;
};