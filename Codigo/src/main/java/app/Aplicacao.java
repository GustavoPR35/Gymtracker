package app;

import service.UsuarioService;
import service.AlimentoService;
import service.DietaService;
import service.DietaAlimentoService;

import static spark.Spark.port;
import static spark.Spark.post;
import static spark.Spark.get;
import static spark.Spark.delete;
import static spark.Spark.staticFiles;

public class Aplicacao {
	
	private static final UsuarioService usuarioService = new UsuarioService();
	private static final AlimentoService alimentoService = new AlimentoService();
	private static final DietaService dietaService = new DietaService();
	private static final DietaAlimentoService dietaAlimentoService = new DietaAlimentoService();
	
	public static void main(String[] args) {
		
		port(4919);
		
		staticFiles.externalLocation("C:\\Users\\PC\\Desktop\\gymtracker\\Codigo\\src\\main\\resources\\public");
		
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
		
		post("/usuario/login", (request, response) -> usuarioService.verificarLogin(request, response) );

		post("/usuario/update", (request, response) -> usuarioService.update(request, response) );
	}
}