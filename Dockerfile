# Use a imagem base do Maven para construir a aplicação
FROM maven:3.8.4-openjdk-11 AS build

# Defina o diretório de trabalho
WORKDIR /app

# Copie o arquivo pom.xml e as dependências do projeto
COPY Codigo/pom.xml .
COPY Codigo/src ./src

# Execute o comando de build do Maven
RUN mvn clean package

# Use a imagem base do OpenJDK para executar a aplicação
FROM openjdk:11-jre-slim

# Defina o diretório de trabalho
WORKDIR /app

# Copie o JAR construído do estágio anterior
COPY --from=build /app/target/gymtracker.com-0.0.1-SNAPSHOT.jar .

# Copie os arquivos estáticos para o contêiner
COPY Codigo/src/main/resources/public /app/public

# Copie o arquivo de configuração para o contêiner
COPY config.properties /app/config.properties

# Exponha a porta que a aplicação irá usar
EXPOSE 4928

# Comando para executar a aplicação
CMD ["java", "-Djava.security.manager", "-jar", "gymtracker.com-0.0.1-SNAPSHOT.jar"]
