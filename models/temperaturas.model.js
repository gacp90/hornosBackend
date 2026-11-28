const { Schema, model } = require('mongoose');

const temperaturaSchema = Schema({

    temperatura: {
        type: String,
        require: true,
    },

    termometro: {
        type: Schema.Types.ObjectId,
        ref: 'Termometros'
    },

    estado: {
        type: String,
        default: 'Normal'
    },

    status: {
        type: Boolean,
        default: true
    },

    fecha: {
        type: Date,
        default: Date.now
    }

});

temperaturaSchema.method('toJSON', function() {

    const { __v, _id, ...object } = this.toObject();
    object.teid = _id;
    return object;

});

temperaturaSchema.index({ termometro: 1, fecha: 1 });

module.exports = model('Temperaturas', temperaturaSchema);