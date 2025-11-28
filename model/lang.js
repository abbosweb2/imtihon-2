// models/lang.js
module.exports = (sequelize, DataTypes) => {
  const Lang = sequelize.define(
    "Lang",
    {
      id: {
        type: DataTypes.SMALLINT,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
    },
    {
      timestamps: false,
      tableName: "langs", // Customer modelidagi references bilan mos bo‘lishi kerak
    }
  );

  Lang.associate = (models) => {
  Lang.hasMany(models.Customer, {
    foreignKey: "lang_id",
    as: "customers",
  });
};


  return Lang;
};
