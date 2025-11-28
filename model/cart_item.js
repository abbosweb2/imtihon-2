module.exports = (sequelize, DataTypes) => {
  const CartItem = sequelize.define(
    "CartItem",
    {
      id: {
        type: DataTypes.SMALLINT,
        primaryKey: true,
        autoIncrement: true,
      },
      ticket_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
    },
    {
      timestamps: false,
      tableName: "cart_item",
      freezeTableName: true,
    }
  );

  CartItem.associate = (models) => {
    CartItem.belongsTo(models.Ticket, {   
      foreignKey: "ticket_id",
      as: "ticket",                     
    });
  };

  return CartItem;
};