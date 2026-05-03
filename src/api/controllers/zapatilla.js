const { deleteFile } = require('../../utils/deleteFile')
const { Zapatilla } = require('../models/zapatilla')
const { Tienda } = require('../models/tienda')

const getZapatillas = async (req, res) => {
  try {
    const zapatillas = await Zapatilla.find().populate('tienda')
    res.status(200).json(zapatillas)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const getZapatilla = async (req, res) => {
  try {
    const zapatilla = await Zapatilla.findById(req.params.id).populate('tienda')
    if (!zapatilla) {
      return res.status(404).json({ message: 'Zapatilla not found' })
    } else {
      res.status(200).json(zapatilla)
    }
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const postZapatilla = async (req, res) => {
  try {
    const newZapatilla = new Zapatilla(req.body)
    if (req.file) {
      newZapatilla.img = req.file.path
    }
    await newZapatilla.save()

    if (req.body.tienda) {
      await Tienda.findByIdAndUpdate(req.body.tienda, {
        $addToSet: { zapatillas: newZapatilla._id }
      })
    }

    res.status(201).json(newZapatilla)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const putZapatilla = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: 'Zapatilla ID is required' })
    }

    const zapatilla = await Zapatilla.findById(req.params.id)
    if (!zapatilla) {
      return res.status(404).json({ message: 'Zapatilla not found' })
    }

    const update = { ...req.body }

    if (req.file) {
      if (zapatilla.img) {
        deleteFile(zapatilla.img)
      }
      update.img = req.file.path
    }

    const updatedZapatilla = await Zapatilla.findByIdAndUpdate(req.params.id,update,{ new: true }).populate('tienda')
     
      
    res.status(200).json(updatedZapatilla)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const deleteZapatilla = async (req, res) => {
  try {
    const deletedZapatilla = await Zapatilla.findByIdAndDelete(req.params.id)
    if (!deletedZapatilla) {
      return res.status(404).json({ message: 'Zapatilla not found' })
    }

    if (deletedZapatilla.img) {
      deleteFile(deletedZapatilla.img)
    }

    if (deletedZapatilla.tienda) {
      await Tienda.findByIdAndUpdate(deletedZapatilla.tienda, {
        $pull: { zapatillas: deletedZapatilla._id }
      })
    }

    res.status(200).json({ message: 'Zapatilla deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  getZapatillas,
  postZapatilla,
  putZapatilla,
  deleteZapatilla,
  getZapatilla
}
