const zapatillasRouter = require('express').Router();
const upload = require('../../middlewares/file');
const { getZapatillas, getZapatilla } = require('../controllers/zapatilla');
const postZapatilla = require('../controllers/zapatilla').postZapatilla;
const putZapatilla = require('../controllers/zapatilla').putZapatilla;
const deleteZapatilla = require('../controllers/zapatilla').deleteZapatilla;

zapatillasRouter.get('/', getZapatillas);
zapatillasRouter.get('/:id', getZapatilla);
zapatillasRouter.post('/', upload.single('img'), postZapatilla);
zapatillasRouter.put('/:id', upload.single('img'), putZapatilla);
zapatillasRouter.delete('/:id', deleteZapatilla);

module.exports = zapatillasRouter;