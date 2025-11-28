module.exports = (sequelize, DataTypes) => {
  const District = sequelize.define(
    "District",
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
      region_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      }
    },
    {
      timestamps: false,
      tableName: "district",
    }
  );

  // Agar siz region bilan bog‘lamoqchi bo‘lsangiz:
  District.associate = (models) => {
    District.belongsTo(models.Region, {  // Customer emas
      foreignKey: "region_id",
      as: "region",
    });
  };

  return District;
};
