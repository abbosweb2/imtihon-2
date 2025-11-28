module.exports = (sequelize, DataTypes) => {
  const HumanCategory = sequelize.define(
    "HumanCategory",
    {
      id: {
        type: DataTypes.SMALLINT,
        primaryKey: true,
        autoIncrement: true,
      },

      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      start_age: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      finish_age: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      gender: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      timestamps: false,
      tableName: "human_category",
    }
  );

  HumanCategory.associate = (models) => {
    HumanCategory.hasMany(models.Customer, {
      foreignKey: "human_category_id",
      as: "customers", 
    });
  };

  return HumanCategory;
};
