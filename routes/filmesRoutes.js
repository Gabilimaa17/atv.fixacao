const express = require('express'); 
const router = express.Router(); 
const filmesController = require('../controllers/filmesController'); 

router.get('/', filmesController.getFilmes); 
 
router.post('/', filmesController.createFilmes); 
 

router.put('/:id', filmesController.updateFilmes); 
 

router.delete('/:id', filmesController.deleteFilmes); 
 
module.exports = router;