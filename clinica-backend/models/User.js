const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true},
    email: {
        type: String,
        required: true,
        unique: true},
    senha: {
        type: String,
        required: true},
    tipo: {
        type: String,
        enum: ['paciente', 'medico', 'admin'],
        required: true},
        criadoEm: {
        type: Date,
        default: Date.now},
    cep: {
        type: String,
        required: true},
    logradouro: {
        type: String,
        required: true},
    bairro: {
        type: String,
        required: true},
    cidade: {
        type: String,
        required: true},
    estado: {
        type: String,
        required: true}
    
});

module.exports = mongoose.model('User', userSchema);