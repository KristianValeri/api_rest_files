const mongoose = require('mongoose')

const zapatillaSchema = new mongoose.Schema(
  {
    marca: { type: String, required: true },
    modelo: { type: String, required: true },
    precio: { type: Number, required: true },
    img: { type: String, required: true },
    tienda: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'tiendas'
    }
  },
  {
    timestamps: true,
    collection: 'zapatillas'
  }
)
const Zapatilla = mongoose.model('zapatillas', zapatillaSchema, 'zapatillas')

module.exports = { Zapatilla }
