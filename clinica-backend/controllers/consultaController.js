const Consulta = require('../models/Consulta');

exports.agendarConsulta = async (req, res) => {
    try {
        const { medico, data, hora, observacoes, nomePaciente } = req.body;
        const paciente = req.user.id; 

        const novaConsulta = new Consulta({
            paciente,
            nomePaciente, 
            medico,
            data,
            hora,
            observacoes,
            status: 'Agendada'
        });

        await novaConsulta.save();
        res.status(201).json({ message: 'Agendamento realizado!', consulta: novaConsulta });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao agendar.', error: error.message });
    }
};

exports.listarConsultas = async (req, res) => {
    try {
        const consultas = await Consulta.find().populate('paciente', 'name email');
        res.json(consultas);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao listar.' });
    }
};

exports.cancelarConsulta = async (req, res) => {
    try {
        await Consulta.findByIdAndUpdate(req.params.id, { status: 'Cancelada' });
        res.json({ message: 'Cancelada.' });
    } catch (error) { res.status(500).send(); }
};

exports.concluirConsulta = async (req, res) => {
    try {
        await Consulta.findByIdAndUpdate(req.params.id, { status: 'Concluída' });
        res.json({ message: 'Concluída.' });
    } catch (error) { res.status(500).send(); }
};