package app;

import service.ExercicioService;
import service.UsuarioService;
import static spark.Spark.get;
import static spark.Spark.port;
import static spark.Spark.post;
import static spark.Spark.staticFiles;

public class Aplicacao {
	
	private static final UsuarioService usuarioService = new UsuarioService();
	private static final ExercicioService exercicioService = new ExercicioService();
	
	public static void main(String[] args) {
		
		port(4919);
		
		staticFiles.externalLocation("src/main/resources/public");
		
		post("/usuario/cadastro", (request, response) -> usuarioService.add(request, response) );
		
		post("/usuario/login", (request, response) -> usuarioService.verificarLogin(request, response) );

		post("/usuario/update", (request, response) -> usuarioService.update(request, response) );

		get("/exercicios", (request, response) -> exercicioService.obterTodosExercicios(request, response) );
	}
}