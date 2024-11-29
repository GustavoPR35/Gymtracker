package app;


import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.util.UUID;
import java.util.stream.Collectors;

import javax.servlet.http.Part;

import service.AlimentoService;
import service.AnuncioService;
import service.ContratoService;
import service.DietaAlimentoService;
import service.DietaService;
import service.ExercicioService;
import service.Ficha_ExerciciosService;
import service.FichasService;
import service.ProfissionalService;
import service.UsuarioService;
import spark.Request;
import spark.Response;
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

	private static String salvarImagemTemporaria(Request request) {
		try {
			Part imagemPart = request.raw().getPart("imagem");
			String nomeArquivo = UUID.randomUUID().toString() + ".png";
			File diretorio = new File("imagens-temporarias/");
			if (!diretorio.exists()) {
				diretorio.mkdirs();
			}

			File destino = new File("imagens-temporarias/" + nomeArquivo);
	
			try (InputStream input = imagemPart.getInputStream();
				 FileOutputStream output = new FileOutputStream(destino)) {
				byte[] buffer = new byte[1024];
				int bytesRead;
				while ((bytesRead = input.read(buffer)) != -1) {
					output.write(buffer, 0, bytesRead);
				}
			}
			return destino.getAbsolutePath();
		} catch (Exception e) {
			e.printStackTrace();
			return null;
		}
	}
	

	public static String executarProcessoIA(String comando) {
		try {
			Process process = Runtime.getRuntime().exec(comando);
	
			// Captura a saída do processo
			String resultado = new BufferedReader(new InputStreamReader(process.getInputStream()))
				.lines()
				.collect(Collectors.joining("\n"));
	
			process.waitFor();
			return resultado;
		} catch (Exception e) {
			e.printStackTrace();
			return "Erro ao executar o comando: " + e.getMessage();
		}
	}
	
	public static void configurarRotasIA() {
		post("/ia/processarImagem", (Request request, Response response) -> {
			String caminhoImagem = request.queryParams("caminhoImagem");
			String tipoImagem = request.queryParams("tipoImagem");
	
			if (caminhoImagem == null || tipoImagem == null) {
				response.status(400);
				return "Parâmetros inválidos.";
			}
	
			String comando = String.format(
				"node C:/Users/alexa/estudos/plmg-cc-ti2-2024-2-g30-gymtracker/Codigo/src/main/java/ia/js_test/main.js %s %s",
				caminhoImagem, tipoImagem
			);
	
			String resultado = executarProcessoIA(comando);
			response.type("application/json");
			return resultado;
		});
	}
	
	public static void main(String[] args) {
		
		port(4919);
		
		staticFiles.externalLocation("C:/Users/alexa/estudos/plmg-cc-ti2-2024-2-g30-gymtracker/Codigo/src/main/resources/public");
		staticFiles.externalLocation("C:/Users/alexa/estudos/plmg-cc-ti2-2024-2-g30-gymtracker/Codigo/src/main/java/ia/js_test");
		configurarRotasIA();
		
		post("/ia/processarImagem", (request, response) -> {
			response.type("application/json");
			String tipo = request.queryParams("tipo");
			String caminhoImagem = request.queryParams("caminho");
		
			if (caminhoImagem != null) {
				File imagem = new File("C:/Users/alexa/estudos/plmg-cc-ti2-2024-2-g30-gymtracker/Codigo/src/main/resources/public" + caminhoImagem);
		
				if (imagem.exists()) {
					return executarProcessoIA(tipo);
				} else {
					response.status(404);
					return "{\"erro\": \"Imagem não encontrada\"}";
				}
			}
		
			response.status(400);
			return "{\"erro\": \"Caminho ou tipo de imagem inválidos\"}";
		});
		
		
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
		
		get("/alimentos", (request, response) -> alimentoService.getAlimentos(request, response) );

		post("/usuario/cadastro", (request, response) -> usuarioService.add(request, response) );
	
		post("/usuario/login", (request, response) -> usuarioService.verificarLogin(request, response) );

		post("/usuario/update", (request, response) -> usuarioService.update(request, response) );

		get("/usuario/get/:id", (request, response) -> usuarioService.get(request, response));

		post("/profissional/cadastro", (request, response) -> profissionalService.add(request, response));

		get("/profissional/:id", (request, response) -> profissionalService.get(request, response));

		post("/anuncio/criar", (request, response) -> anuncioService.add(request, response));

		get("/anuncio/listar", (request, response) -> anuncioService.listar(request, response));

		get("/anuncio/get/:id", (request, response) -> anuncioService.get(request, response));

		post("/contrato/adicionar", (request, response) -> contratoService.add(request, response));

		get("/contrato/listar", (request, response) -> contratoService.list(request, response));

		get("/contrato/listar/:id", (request, response) -> contratoService.listById(request, response));
		
		

		

	}
}


