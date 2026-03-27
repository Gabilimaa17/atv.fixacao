const filmesModel = require('../models/filmesModels'); 

exports.getFilmes= async (req, res) => { 
  try { 
    const filme = await filmesModel.findAll(); 
    res.json(filme);  
  } catch (err) { 
    console.error('Erro ao buscar filme:', err); 
    res.status(500).json({ error: 'Erro interno ao buscar esse filme' }); 
  } 
}; 

exports.createFilmes = async (req, res) => { 
    const {titulo_original, titulo_portugues, ano_lancamento,data_lancamento,descricao,duracao,classificacao,pais_origin,idioma_origin } = req.body;  
     
    if (! titulo_original || !titulo_portugues || !ano_lancamento || !data_lancamento || !descricao || !duracao || !classificacao || !pais_origin || !idioma_origin) { 
        return res.status(400).json({ error: 'Todos os campos são obrigatórios.' }); 
    } 

    try { 
        const newFilmes = await filmesModel.create(titulo_original, titulo_portugues, ano_lancamento,data_lancamento,descricao,duracao,classificacao,pais_origin,idioma_origin); 
        res.status(201).json(newFilmes);  
    } catch (err) { 
        console.error('Erro ao criar filmes:', err); 
        res.status(500).json({ error: 'Erro interno ao criar filmes' }); 
    } 
}; 

exports.updateFilmes = async (req, res) => { 
    const id = req.params.id; 
    const { titulo_original, titulo_portugues, ano_lancamento,data_lancamento,descricao,duracao,classificacao,pais_origin,idioma_origin } = req.body; 
     
    if (! titulo_original || !titulo_portugues || !ano_lancamento || !data_lancamento || !descricao || !duracao || !classificacao || !pais_origin || !idioma_origin ) { 
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' }); 
    } 

    try { 
        const updatedFilmes = await filmesModel.update(titulo_original, titulo_portugues, ano_lancamento,data_lancamento,descricao,duracao,classificacao,pais_origin,idioma_origin, id); 
         
        if (!updatedFilmes) { 
            return res.status(404).json({ error: 'Filmes não encontrado.' }); 
        } 

        res.json(updatedFilmes);  
    } catch (err) { 
        console.error('Erro ao atualizar filmes:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar filmes' }); 
    } 
}; 

exports.deleteFilmes = async (req, res) => {
    const { id } = req.params;

    try {
        const deleteFilmes = await filmesModel.delete(id);
        
        if (!deleteFilmes) {
            return res.status(404).json({ error: 'Filmes não encontrado para exclusão.' });
        }
        
        res.json({ message: 'Filme removido com sucesso',filme: deleteFilmes});
    } catch (err) {
        console.error('Erro ao deletar filme:', err);
        res.status(500).json({ error: 'Erro interno ao deletar filme' });
    }
};