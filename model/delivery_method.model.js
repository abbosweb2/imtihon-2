module.exports = (sequelize, DataTypes) => {
  const delivery_method = sequelize.define("delivery_method", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  return delivery_method;
};