
CREATE TABLE Usuario (
    Id_Usuario INT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(255), NOT NULL, UNIQUE,
    senha VARCHAR(50), NOT NULL,
    data_nascimento DATE,
    peso DECIMAL(5,2)
    altura DECIMAL(5,2)
);

CREATE TABLE Ficha (
    Id_Ficha INT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    exercicios INT, NOT NULL
    Id_Usuario INT,
    FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id_Usuario)
);

CREATE TABLE Exercicio (
    Id_Exercicio INT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    execucao TEXT, NOT NULL,
    musculo VARCHAR(100),
    Id_Ficha INT,
    FOREIGN KEY (Id_Ficha) REFERENCES Ficha(Id_Ficha)
);

CREATE TABLE Dieta (
    Id_Dieta INT PRIMARY KEY,
    nome VARCHAR(50) NOT NULL,
    calorias_total INT,
    carboidratos_total DECIMAL (5, 2),
    proteinas_total DECIMAL (5, 2),
    gordura_total DECIMAL (5, 2),
    Id_Usuario INT,
    FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id_Usuario)
);

CREATE TABLE Alimento (
    Id_Alimento INT PRIMARY KEY,
    nome VARCHAR(50) NOT NULL,
    calorias INT,
    carboidratos DECIMAL (5, 2),
    proteinas DECIMAL (5, 2),
    gordura DECIMAL (5, 2),
    Id_Dieta INT,
    FOREIGN KEY (Id_Dieta) REFERENCES Usuario(Id_Dieta)
);


