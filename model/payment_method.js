module.exports = (sequelize, DataTypes) => {
  const payment_method = sequelize.define("payment_method", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  return payment_method;
};