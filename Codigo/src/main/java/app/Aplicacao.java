package app;


import service.ExercicioService;
import service.Ficha_ExerciciosService;
import service.FichasService;
import service.UsuarioService;
import service.AlimentoService;
import service.DietaService;
import service.DietaAlimentoService;

import static spark.Spark.get;
import static spark.Spark.port;
import static spark.Spark.post;
import static spark.Spark.put;
import static spark.Spark.delete;
import static spark.Spark.staticFiles;

public class Aplicacao {
	
	private static final ExercicioService exercicioService = new ExercicioService();
	private static final Ficha_ExerciciosService ficha_exerciciosService = new Ficha_ExerciciosService();
	private static final FichasService fichasService = new FichasService();
	private static final UsuarioService usuarioService = new UsuarioService();
	private static final AlimentoService alimentoService = new AlimentoService();
	private static final DietaService dietaService = new DietaService();
	private static final DietaAlimentoService dietaAlimentoService = new DietaAlimentoService();
	private static final ExercicioService exercicioService = new ExercicioService();
	private static final FichasService fichasService = new FichasService();
	private static final Ficha_ExerciciosService ficha_exerciciosService = new Ficha_ExerciciosService();
	
	public static void main(String[] args) {
		
		port(4919);
		
		staticFiles.externalLocation("C:\\Users\\PC\\Desktop\\gymtracker\\Codigo\\src\\main\\resources\\public");
		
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

		post("/dieta/alimento/adicionar", (request, response) -> dietaAlimentoService.adicionar(request, response));
		
		post("/dieta/alimento/remover", (request, response) -> dietaAlimentoService.remover(request, response));
		
		delete("/dieta/alimento/removerAll/:id", (request, response) -> dietaAlimentoService.removerAll(request, response));

		post("/dieta/alimento/atualizar", (request, response) -> dietaAlimentoService.atualizar(request, response));

		get("/dieta/alimento", (request, response) -> dietaAlimentoService.listar(request, response));

		get("/dieta/alimento/quantidade/:id", (request, response) -> dietaAlimentoService.contarAlimentos(request, response));

		get("/dieta/verify", (request, response) -> dietaService.verifyOwner(request, response));

		post("/dieta/atualizarMacros", (request, response) -> dietaService.atualizarMacros(request, response));

		get("/dieta/listar", (request, response) -> dietaService.getDietasPorUsuario(request, response));

		delete("/dieta/:id", (request, response) -> dietaService.deletarDieta(request, response));

		get("/dieta/:id", (request, response) -> dietaService.getDietaById(request, response));		
		
		post("/dieta/criar", (request, response) -> dietaService.criarDieta(request, response));
		
		get("/alimentos", (request, response) -> alimentoService.getAlimentos(request, response) );

		post("/usuario/cadastro", (request, response) -> usuarioService.add(request, response) );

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