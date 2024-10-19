const express = require('express');
const { Pool } = require('pg');

const pool = new Pool({
    user: 'annabmv', 
    host: 'gymtracker.postgres.database.azure.com', 
    database: 'exercicio', 
    password: 'Ig091172', 
    port: 5432, 
    ssl: {
        rejectUnauthorized: false 
    }
});


const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/formulario.html');
});

app.post('/cadastrarExercicio', (req, res) => {
    const nome = req.body['nome-exercicio'];
    const { repeticoes, carga, descanso } = req.body;

    const query = `
    INSERT INTO public.exercicio (nome, num_repeticoes, carga, tempo_descanso)
    VALUES ($1, $2, $3, $4)
`;
pool.query(query, [nome, repeticoes, carga, descanso], (err, result) => {
    if (err) {
        console.error('Erro ao inserir dados:', err);
        res.send('Erro ao cadastrar exercício: ' + err.message);
    } else {
        res.send('Exercício cadastrado com sucesso!');
    }
});
});


app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
