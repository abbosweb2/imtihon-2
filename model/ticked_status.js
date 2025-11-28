module.exports = (sequelize, DataTypes) => {
  const ticed_status = sequelize.define("ticed_status", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  return ticed_status;
};