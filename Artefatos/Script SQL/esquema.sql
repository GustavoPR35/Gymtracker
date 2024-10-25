
CREATE TABLE Usuario (
    Id_Usuario INT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    senha VARCHAR(50), NOT NULL,
    peso DECIMAL(5,2), NOT NULL,
    altura DECIMAL(5,2), NOT NULL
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
    execucao VARCHAR(100),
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


