require('dotenv').config()
const mongoose = require('mongoose')

const { Tienda } = require('../../api/models/tienda')
const { tiendas } = require('../../data/tiendas')

const lanzarSemilla = async () => {
  try {
    await mongoose.connect(process.env.DB_URL)

    await Tienda.collection.drop()
    console.log('Tiendas eliminadas')

    await Tienda.insertMany(tiendas)
    console.log('Tiendas introducidas')

    await mongoose.disconnect()
    console.log('Desconectamos de BBDD')
  } catch (error) {
    console.log('Error:', error.message || error)
  }
}

lanzarSemilla()

module.exports = { tiendas }
