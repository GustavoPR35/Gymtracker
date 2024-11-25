CREATE TABLE usuario (
    id_usuario SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    data_nascimento DATE,
    altura DECIMAL(3,2),
    peso DECIMAL(5,2)
);

CREATE TABLE exercicio (
    id_exercicio SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
<<<<<<< HEAD
    musculo VARCHAR(255) NOT NULL,
=======
    regiao VARCHAR(255) NOT NULL,
    equipamento VARCHAR(255) NOT NULL,
>>>>>>> origin/master
    execucao TEXT NOT NULL
);

CREATE TABLE fichas (
    id_ficha SERIAL PRIMARY KEY,
    id_usuario INT NOT NULL,
    nome VARCHAR(255) NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario)
);

CREATE TABLE ficha_exercicios (
    id_ficha INT NOT NULL,
    id_exercicio INT NOT NULL,
    diaDaSemana VARCHAR(20) NOT NULL,
    reps INT NOT NULL,
    sets INT NOT NULL,
    peso DECIMAL NOT NULL,
    observacoes TEXT,
    PRIMARY KEY (id_ficha, id_exercicio, diaDaSemana),
    FOREIGN KEY (id_ficha) REFERENCES fichas(id_ficha),
    FOREIGN KEY (id_exercicio) REFERENCES exercicio(id_exercicio)
);

CREATE TABLE dieta (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255),
    id_usuario INT,
    calorias_total INT,
    carbo_total FLOAT,
    proteina_total FLOAT,
    gordura_total FLOAT,
    FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario)
);

CREATE TABLE alimentos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    calorias INT NOT NULL,
    carboidratos NUMERIC(10, 2) NOT NULL,
    proteinas NUMERIC(10, 2) NOT NULL,
    gordura NUMERIC(10, 2) NOT NULL
);

CREATE TABLE dietas_alimentos (
    id SERIAL PRIMARY KEY,
    id_dieta INT REFERENCES dieta(id),
    id_alimento INT REFERENCES alimentos(id),
    quantidade DOUBLE PRECISION NOT NULL
);
