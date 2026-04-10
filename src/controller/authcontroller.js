const { successResponse, errorResponse } = require('../helpers/response');
const { User, Role } = require('../models');
const bcrypt = require('bcrypt');
const { generateToken } = require('../helpers/jwt');

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return errorResponse(res, 'Correo y contraseña requeridos', 400);
    }

    const user = await User.findOne({
      where: { email },
      include: [{ model: Role, as: 'rol', attributes: ['id_rol', 'nombre'] }]
    });

    if (!user) return errorResponse(res, 'Credenciales incorrectas', 401);
    
    if (user.estado !== 'ACTIVO') {
      return errorResponse(res, 'Usuario inactivo o bloqueado', 403);
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) return errorResponse(res, 'Credenciales incorrectas', 401);

    const token = generateToken({
      id_usuario: user.id_usuario,
      email: user.email,
    });

    return successResponse(res, 'Inicio de sesión exitoso', {
      token,
      usuario: {
        id_usuario: user.id_usuario,
        email: user.email,
        rol: user.rol ? user.rol.nombre : null
      }
    });
  } catch (error) {
    return errorResponse(res, 'Error en el servidor al intentar iniciar sesión', 500, error.message);
  }
};

const me = async (req, res) => {
  return successResponse(res, 'Usuario autenticado obtenido correctamente', req.user);
};

module.exports = {
  login,
  me,
};