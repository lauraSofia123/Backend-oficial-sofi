require('dotenv').config({ path: './src/.env' });
const { sequelize, AreaFormacion } = require('./src/models');

const syncAndSeed = async () => {
  try {
    console.log('Conectando y sincronizando todas las tablas con la base de datos...');
    // force: true es seguro aquí asumiendo que tu base de datos recién se acaba de crear y está vacía
    await sequelize.sync({ force: true });
    console.log('✅ ¡Todas las tablas fueron creadas exitosamente!');

    console.log('Insertando áreas de formación por defecto...');
    await AreaFormacion.bulkCreate([
      { nombre_area: 'Tecnología e Informática' },
      { nombre_area: 'Administración y Gestión Empresarial' },
      { nombre_area: 'Salud' },
      { nombre_area: 'Electricidad y Electrónica' },
      { nombre_area: 'Agroindustria' },
      { nombre_area: 'Construcción e Infraestructura' },
      { nombre_area: 'Diseño y Comunicación Gráfica' },
      { nombre_area: 'Turismo y Hotelería' },
    ]);
    console.log('✅ Áreas de formación cargadas exitosamente.');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error al sincronizar:', error.message);
    process.exit(1);
  }
};

syncAndSeed();
