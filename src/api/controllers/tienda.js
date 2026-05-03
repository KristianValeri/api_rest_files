const { deleteFile } = require('../../utils/deleteFile')
const { Tienda } = require('../models/tienda')

const getTiendas = async (req, res) => {
  try {
    const tiendas = await Tienda.find().populate('zapatillas')
    res.status(200).json(tiendas)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const getTienda = async (req, res) => {
  try {
    const tienda = await Tienda.findById(req.params.id).populate('zapatillas')
    if (!tienda) {
      return res.status(404).json({ message: 'Tienda not found' })
    } else {
      res.status(200).json(tienda)
    }
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const postTienda = async (req, res) => {
  try {
    const newTienda = new Tienda(req.body)
    if (req.file) {
      newTienda.logo = req.file.path
    }
    await newTienda.save()
    res.status(201).json(newTienda)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const putTienda = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: 'Tienda ID is required' })
    }

    const tienda = await Tienda.findById(req.params.id)
    if (!tienda) {
      return res.status(404).json({ message: 'Tienda not found' })
    }

    const { zapatillas, ...updateData } = req.body
    const update = { ...updateData }

    if (req.file) {
      if (tienda.logo) {
        deleteFile(tienda.logo)
      }
      update.logo = req.file.path
    }

    if (zapatillas) {
      update.$addToSet = { zapatillas: { $each: zapatillas } }
    }

    const updatedTienda = await Tienda.findByIdAndUpdate(
      req.params.id,
      update,
      { new: true }
    ).populate('zapatillas')

    res.status(200).json(updatedTienda)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const deleteTienda = async (req, res) => {
  try {
    const deletedTienda = await Tienda.findByIdAndDelete(req.params.id)
    deleteFile(deletedTienda.logo)
    if (!deletedTienda) {
      return res.status(404).json({ message: 'Tienda not found' })
    } else {
      res.status(200).json({ message: 'Tienda deleted successfully' })
    }
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = { getTiendas, postTienda, putTienda, deleteTienda, getTienda }
