const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/authmiddleware');
const { requireRole } = require('../middlewares/permissionsmiddleware');
const { validateRequiredFields } = require('../middlewares/validatemiddleware');
const {
  getGrupos,
  verificarNumeroFicha,
  getGrupoById,
  createGrupo,
  updateGrupo,
  changeEstadoGrupo,
  getAreasFormacion,
} = require('../controller/gruposcontroller');

// ── Catálogo de áreas (para el dropdown del formulario) ──────────
router.get('/areas', authMiddleware, getAreasFormacion);

// ── Listado y detalle ────────────────────────────────────────────
router.get('/', authMiddleware, requireRole('coordinador'), getGrupos);
router.get('/verificar/:numero_ficha', authMiddleware, requireRole('coordinador'), verificarNumeroFicha);
router.get('/:id', authMiddleware, requireRole('coordinador'), getGrupoById);

// ── Creación ─────────────────────────────────────────────────────
router.post(
  '/',
  authMiddleware,
  requireRole('coordinador'),
  validateRequiredFields(['numero_ficha', 'id_area', 'programa', 'jornada', 'trimestres']),
  createGrupo
);

// ── Actualización ─────────────────────────────────────────────────
router.put(
  '/:id',
  authMiddleware,
  requireRole('coordinador'),
  updateGrupo
);

// ── Cambio de estado ──────────────────────────────────────────────
router.patch(
  '/:id/estado',
  authMiddleware,
  requireRole('coordinador'),
  validateRequiredFields(['estado']),
  changeEstadoGrupo
);

module.exports = router;




