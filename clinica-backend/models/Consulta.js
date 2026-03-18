const mongoose = require('mongoose');

const ConsultaSchema = new mongoose.Schema({

    paciente: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    medico: {
        type: String,
        required: true,
        trim: true
    },
    data: {
        type: Date,
        required: true
    },
    hora: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Agendada', 'Concluída', 'Cancelada'],
        default: 'Agendada'
    },
    observacoes: {
        type: String,
        trim: true
    }
},
{
    timestamps: true
});

module.exports = mongoose.model('Consulta', ConsultaSchema);