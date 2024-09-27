
CREATE TABLE Usuario (
    Id_Usuario INT PRIMARY KEY,
    Nome VARCHAR(100) NOT NULL,
    Idade INT,
    Altura DECIMAL (5, 2),
    Peso DECIMAL (5, 2)
);

CREATE TABLE Ficha (
    Id_Ficha INT PRIMARY KEY,
    Nome VARCHAR(100) NOT NULL,
    Objetivo VARCHAR(255),
    Data_Criacao DATE,
    Id_Usuario INT,
    FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id_Usuario)
);

CREATE TABLE Dieta (
    Id_Dieta INT PRIMARY KEY,
    Alimento VARCHAR(100) NOT NULL,
    Objetivo VARCHAR(255),
    Data_Criacao DATE,
    Id_Usuario INT,
    FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id_Usuario)
);

CREATE TABLE Exercicio (
    Id_Exercicio INT PRIMARY KEY,
    Nome VARCHAR(100) NOT NULL,
    Num_Repeticoes INT,
    Carga DECIMAL (5, 2),
    Tempo_Descanso INT,
    Variacao VARCHAR(100),
    Id_Ficha INT,
    FOREIGN KEY (Id_Ficha) REFERENCES Ficha(Id_Ficha)
);
