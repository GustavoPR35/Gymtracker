package app;

import service.AlimentoService;
import service.AnuncioService;
import service.ContratoService;
import service.DietaAlimentoService;
import service.DietaService;
import service.ExercicioService;
import service.Ficha_ExerciciosService;
import service.FichasService;
import service.ProfissionalService;
import service.IAService;
import service.SelecionadosService;
import service.UsuarioService;
import static spark.Spark.delete;
import static spark.Spark.get;
import static spark.Spark.port;
import static spark.Spark.post;
import static spark.Spark.put;
import static spark.Spark.staticFiles;

public class Aplicacao {
	
	private static final UsuarioService usuarioService = new UsuarioService();
	private static final AlimentoService alimentoService = new AlimentoService();
	private static final DietaService dietaService = new DietaService();
	private static final DietaAlimentoService dietaAlimentoService = new DietaAlimentoService();
	private static final ExercicioService exercicioService = new ExercicioService();
	private static final FichasService fichasService = new FichasService();
	private static final Ficha_ExerciciosService ficha_exerciciosService = new Ficha_ExerciciosService();
	private static final ProfissionalService profissionalService = new ProfissionalService();
	private static final AnuncioService anuncioService = new AnuncioService();
	private static final ContratoService contratoService = new ContratoService();
	private static final SelecionadosService selecionadoService = new SelecionadosService();
	private static final IAService iaService = new IAService();
	
	public static void main(String[] args) {
		
		port(4928);
		
		staticFiles.externalLocation("C:\\Users\\PC\\Documents\\GitHub\\plmg-cc-ti2-2024-2-g30-gymtracker\\Codigo\\src\\main\\resources\\public");

		post("/IA/analisarTabelaNutri", (request, response) -> iaService.analisarTabelaNutri(request, response));

		get("/exercicios", (request, response) -> exercicioService.obterTodosExercicios(request, response) );

		get("/exercicios/:id", (request, response) -> exercicioService.obterExercicioPorId(request, response));

		post("/fichas", (request, response) -> fichasService.add(request, response));	

		get("/fichas/getFicha/:id_ficha", (request, response) -> fichasService.get(request, response));

		get("/fichas/profissional/:id_criador", (request, response) -> fichasService.obterFichaPorIdCriador(request, response));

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

		get("/dieta/profissional/:id_criador", (request, response) -> dietaService.getDietaByCriador(request, response));

		get("/dieta/:id_dieta", (request, response) -> dietaService.getDietaById(request, response));		
		
		post("/dieta/criar", (request, response) -> dietaService.criarDieta(request, response));

		post("/alimentos/adicionar", (request, response) -> alimentoService.add(request, response));
		
		get("/alimentos", (request, response) -> alimentoService.getAlimentos(request, response) );

		post("/usuario/cadastro", (request, response) -> usuarioService.add(request, response) );
	
		post("/usuario/login", (request, response) -> usuarioService.verificarLogin(request, response) );

		post("/usuario/update", (request, response) -> usuarioService.update(request, response) );

		get("/usuario/get/:id", (request, response) -> usuarioService.get(request, response));

		post("/profissional/cadastro", (request, response) -> profissionalService.add(request, response));

		get("/profissional/:id", (request, response) -> profissionalService.get(request, response));

		get("/profissional/getPerm/:id", (request, response) -> profissionalService.getPerm(request, response));

		delete("/profissional/:id", (request, response) -> profissionalService.remove(request, response));

		post("/anuncio/criar", (request, response) -> anuncioService.add(request, response));

		get("/anuncio/listar", (request, response) -> anuncioService.listar(request, response));

		get("/anuncio/get/:id", (request, response) -> anuncioService.get(request, response));

		delete("/anuncio/:id", (request, response) -> anuncioService.remove(request, response));

		post("/contrato/adicionar", (request, response) -> contratoService.add(request, response));

		get("/contrato/listar", (request, response) -> contratoService.list(request, response));

		get("/contrato/listar/:id", (request, response) -> contratoService.listById(request, response));

		delete("/contrato/:id", (request, response) -> contratoService.remove(request, response));

		post("/selecionados/cadastro", (request, response) -> selecionadoService.add(request, response));

		post("/selecionados/update", (request, response) -> selecionadoService.update(request, response));

		get("/selecionados/get/:id", (request, response) -> selecionadoService.get(request, response));
	}
}
