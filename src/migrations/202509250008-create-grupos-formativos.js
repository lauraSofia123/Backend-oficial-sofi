'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('grupos_formativos', {
      id_grupo: {
        type: Sequelize.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      numero_ficha: {
        type: Sequelize.STRING(30),
        allowNull: false,
        unique: true,
      },
      id_area: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: {
          model: 'areas_formacion',
          key: 'id_area',
        },
        onUpdate: 'CASCADE',
      },
      programa: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      jornada: {
        type: Sequelize.STRING(30),
        allowNull: false,
      },
      fecha_inicio: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      fecha_fin: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      id_ambiente: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: true,
        references: {
          model: 'ambientes',
          key: 'id_ambiente',
        },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      },
      id_instructor_lider: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: true,
        references: {
          model: 'instructores',
          key: 'id_instructor',
        },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      },
      estado: {
        type: Sequelize.ENUM('ACTIVO', 'CERRADO', 'SUSPENDIDO'),
        allowNull: false,
        defaultValue: 'ACTIVO',
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('grupos_formativos');
  },
};
