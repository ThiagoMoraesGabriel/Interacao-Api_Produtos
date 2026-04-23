// routes/prodRoutes.js 
const express = require('express'); 
const router = express.Router(); 
const produtoController = require('../controllers/produtoController');

// Lista todos os produtos
router.get('/', produtoController.getProdutos); 

// Busca usuários por nome ou id
router.get('/buscar', produtoController.searchProdutos); 

// Cria um novo produto (espera nomeProd, preco, catProd, modelo, fabricante, estoque, locall no body)
router.post('/', produtoController.createProduto); 

// Atualiza um produto pelo ID (espera nomeProd, preco, catProd, modelo, fabricante, estoque, locall no body)
router.put('/:idProd', produtoController.updateProduto); 

// Remove um produto pelo ID
router.delete('/:idProd', produtoController.deleteProduto); 

module.exports = router; 