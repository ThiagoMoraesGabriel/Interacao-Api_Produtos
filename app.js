const express = require('express'); 
const app = express(); 
const produtoRoutes = require('./routes/produtoRoutes');

// Middleware para servir os arquivos estáticos do front_end
app.use(express.static('public'));

// Middleware para interpretar JSON no corpo das requisições 
app.use(express.json()); 

// Aplica as rotas de usuário com o prefixo '/users' 
// O caminho '/' no userRoutes.js se torna '/users' aqui. 
app.use('/produtosInfo', produtoRoutes);  

// Inicia o servidor na porta 3000 
app.listen(3000, () => { 
    console.log('Servidor rodando em http://localhost:3000'); 
}); 

