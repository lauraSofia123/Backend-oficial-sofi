const sequelize = require('./src/config/db');

async function test() {
  try {
    const [results, metadata] = await sequelize.query("SHOW COLUMNS FROM grupos_formativos LIKE 'estado'");
    console.log("SCHEMA OF ESTADO COLUMN:");
    console.log(JSON.stringify(results, null, 2));
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
test();
