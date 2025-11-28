module.exports = (sequelize, DataTypes) => {
  const CustomerAdress = sequelize.define(
    "CustomerAdress",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      customer_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      region_id: {
        type: DataTypes.BIGINT, 
        allowNull: false,
      },
      district_id: {
        type: DataTypes.BIGINT, 
        allowNull: false,
      },
      street: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      house: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      flat: {
        type: DataTypes.STRING,
        allowNull: true, 
      },
      location: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      post_index: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      info: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      timestamps: false,
      tableName: "customer_adress",
    }
  );

  CustomerAdress.associate = (models) => {
    CustomerAdress.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "customer",
    });
  };

  return CustomerAdress;
};