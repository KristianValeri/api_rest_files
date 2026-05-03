const tiendasRouter = require('express').Router()
const upload = require('../../middlewares/file')
const {
  getTiendas,
  getTienda,
  postTienda,
  putTienda,
  deleteTienda
} = require('../controllers/tienda')

tiendasRouter.get('/', getTiendas)
tiendasRouter.get('/:id', getTienda)
tiendasRouter.post('/', upload.single('logo'), postTienda)
tiendasRouter.put('/:id', upload.single('logo'), putTienda)
tiendasRouter.delete('/:id', deleteTienda)

module.exports = tiendasRouter
