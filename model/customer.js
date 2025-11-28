module.exports = (sequelize, DataTypes) => {
  const Customer = sequelize.define(
    "Customer",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      first_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      last_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      hashed_password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      birth_date: {
        type: DataTypes.DATE,
      },
      gender: {
        type: DataTypes.SMALLINT, // 0 = male, 1 = female, 2 = other
      },
      lang_id: {
        type: DataTypes.SMALLINT,
        references: {
          model: "langs", // PostgreSQL table nomi kichik harf bilan
          key: "id",
        },
        allowNull: false,
      },
      hashed_refresh_token: {
        type: DataTypes.STRING,
      },
      cart_item_id: {   // agar CartItem bilan relation bo‘lsa
        type: DataTypes.SMALLINT,
        allowNull: true,
      },
    },
    {
      timestamps: false,
      tableName: "customer",
    }
  );

  Customer.associate = (models) => {
    Customer.belongsTo(models.Lang, {
      foreignKey: "lang_id",
      as: "lang",
    });

    Customer.belongsTo(models.CartItem, {
      foreignKey: "cart_item_id",
      as: "cart_item",
    });
  };

  return Customer;
};
