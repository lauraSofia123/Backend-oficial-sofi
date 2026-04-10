'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('areas_formacion', {
      id_area: {
        type: Sequelize.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      nombre_area: {
        type: Sequelize.STRING(150),
        allowNull: false,
        unique: true,
      },
    });

    // Seed de áreas de formación por defecto
    await queryInterface.bulkInsert('areas_formacion', [
      { nombre_area: 'Tecnología e Informática' },
      { nombre_area: 'Administración y Gestión Empresarial' },
      { nombre_area: 'Salud' },
      { nombre_area: 'Electricidad y Electrónica' },
      { nombre_area: 'Agroindustria' },
      { nombre_area: 'Construcción e Infraestructura' },
      { nombre_area: 'Diseño y Comunicación Gráfica' },
      { nombre_area: 'Turismo y Hotelería' },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('areas_formacion');
  },
};
