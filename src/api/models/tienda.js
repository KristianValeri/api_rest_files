const mongoose = require('mongoose')

const tiendaSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    direccion: { type: String, required: true },
    telefono: { type: String, required: true },
    logo: { type: String, required: true },
    zapatillas: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'zapatillas'
      }
    ]
  },
  {
    timestamps: true,
    collection: 'tiendas'
  }
)
const Tienda = mongoose.model('tiendas', tiendaSchema, 'tiendas')

module.exports = { Tienda }
