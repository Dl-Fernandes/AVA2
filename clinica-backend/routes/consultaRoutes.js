const express = require('express');
const router = express.Router();

const {
    agendarConsulta,
    listarConsultas,
    cancelarConsulta,
    concluirConsulta
} = require('../controllers/consultaController');

const {
    autenticar,
    verificarTipo
} = require('../middlewares/authMiddleware');

router.post('/', autenticar, verificarTipo(['paciente']), agendarConsulta);

router.get('/', autenticar, verificarTipo(['admin', 'secretaria']), listarConsultas);

router.delete('/:id', autenticar, verificarTipo(['admin', 'secretaria']), cancelarConsulta);

router.put('/:id/concluir', autenticar, verificarTipo(['admin', 'secretaria']), concluirConsulta);

module.exports = router;