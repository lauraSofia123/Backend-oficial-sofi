const sequelize = require('../config/db');
const User = require('./users');
const Role = require('./roles');
const Apprentice = require('./apprentices');
const AreaFormacion = require('./areaformacion');
const GrupoFormativo = require('./grupoformativo');

User.belongsTo(Role, {
  foreignKey: 'id_rol',
  as: 'rol',
});

Role.hasMany(User, {
  foreignKey: 'id_rol',
  as: 'usuarios',
});

Apprentice.belongsTo(User, {
  foreignKey: 'id_usuario',
  as: 'usuario',
});

User.hasOne(Apprentice, {
  foreignKey: 'id_usuario',
  as: 'aprendiz',
});

GrupoFormativo.belongsTo(AreaFormacion, {
  foreignKey: 'id_area',
  as: 'area',
});

AreaFormacion.hasMany(GrupoFormativo, {
  foreignKey: 'id_area',
  as: 'grupos',
});


module.exports = {
  sequelize,
  User,
  Role,
  Apprentice,
  AreaFormacion,
  GrupoFormativo,
};
