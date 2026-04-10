require('dotenv').config({ path: './src/.env' });
const { Role, User } = require('./src/models');
const bcrypt = require('bcrypt');

const seedUser = async () => {
  try {
    const roleId = 1;
    // Creamos el rol de coordinador
    await Role.findOrCreate({
      where: { id_rol: roleId },
      defaults: { nombre: 'coordinador', descripcion: 'Rol para Coordinador Académico' }
    });

    // Creamos un usuario de prueba
    const hashedPassword = await bcrypt.hash('123456', 10);
    await User.findOrCreate({
      where: { email: 'coordinador@sima.com' },
      defaults: {
        password: hashedPassword,
        id_rol: roleId,
        estado: 'ACTIVO',
        created_at: new Date()
      }
    });

    console.log('✅ Rol y Usuario de prueba creados exitosamente.');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

seedUser();
