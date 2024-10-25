package app;

import service.ExercicioService;

import service.Ficha_ExerciciosService;
import service.FichasService;
import service.UsuarioService;
import static spark.Spark.delete;

import static spark.Spark.get;
import static spark.Spark.port;
import static spark.Spark.post;
import static spark.Spark.put;
import static spark.Spark.staticFiles;

public class Aplicacao {
	
	private static final UsuarioService usuarioService = new UsuarioService();
	private static final ExercicioService exercicioService = new ExercicioService();
  private static final FichasService fichasService = new FichasService();
	private static final Ficha_ExerciciosService ficha_exerciciosService = new Ficha_ExerciciosService();
	
	public static void main(String[] args) {
		
		port(4919);
		
		staticFiles.externalLocation("src/main/resources/public");
		
		post("/usuario/cadastro", (request, response) -> usuarioService.add(request, response) );
		
		post("/usuario/login", (request, response) -> usuarioService.verificarLogin(request, response) );

		post("/usuario/update", (request, response) -> usuarioService.update(request, response) );

		get("/exercicios", (request, response) -> exercicioService.obterTodosExercicios(request, response) );

		get("/exercicios/:id", (request, response) -> exercicioService.obterExercicioPorId(request, response));

		post("/fichas", (request, response) -> fichasService.add(request, response));

		get("/fichas/:id_usuario", (request, response) -> fichasService.obterFichasPorIdUsuario(request, response));

		get("/fichas/:id/exercicios", (request, response) -> ficha_exerciciosService.obterExerciciosPorFichaId(request, response));

		delete("/fichas/:id_ficha/exercicios/:id_exercicio/:dia_semana", (request, response) -> ficha_exerciciosService.remove(request, response));
	
		delete("/fichas/:id_ficha", (request, response) -> fichasService.remove(request, response));

		put("/fichas/:id_ficha/exercicios/:id_exercicio/:dia_semana", (request, response) -> ficha_exerciciosService.update(request, response));

		post("/fichas/exercicios", (request, response) -> ficha_exerciciosService.add(request, response));

		put("/fichas/:id_ficha", (request, response) -> fichasService.update(request, response));

	}
}