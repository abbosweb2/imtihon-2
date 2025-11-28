module.exports = (sequelize, DataTypes) => {
  const event_type = sequelize.define(
    "event_type",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      parent_event_type_id: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
  );



  return event_type;
};