package app;

import service.UsuarioService;
import service.AlimentoService;
import service.DietaService;
<<<<<<< HEAD
import service.DietaAlimentoService;
=======
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4

import static spark.Spark.port;
import static spark.Spark.post;
import static spark.Spark.get;
import static spark.Spark.staticFiles;

public class Aplicacao {
	
	private static final UsuarioService usuarioService = new UsuarioService();
	private static final AlimentoService alimentoService = new AlimentoService();
	private static final DietaService dietaService = new DietaService();
<<<<<<< HEAD
	private static final DietaAlimentoService dietaAlimentoService = new DietaAlimentoService();
=======
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
	
	public static void main(String[] args) {
		
		port(4919);
		
		staticFiles.externalLocation("src/main/resources/public");
		
<<<<<<< HEAD
		post("/dieta/alimento/adicionar", (request, response) -> dietaAlimentoService.adicionar(request, response));
		
		post("/dieta/alimento/remover", (request, response) -> dietaAlimentoService.remover(request, response));
		
		get("/dieta/:id/alimentos", (request, response) -> dietaAlimentoService.listar(request, response));
		
		get("/dieta/listar", (request, response) -> dietaService.getDietasPorUsuario(request, response));
		
		get("/dieta/:id", (request, response) -> dietaService.getDietaById(request, response));		

=======
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
		post("/dieta/criar", (request, response) -> dietaService.criarDieta(request, response));
		
		get("/alimentos", (request, response) -> alimentoService.getAlimentos(request, response) );

		post("/usuario/cadastro", (request, response) -> usuarioService.add(request, response) );
		
		post("/usuario/login", (request, response) -> usuarioService.verificarLogin(request, response) );

		post("/usuario/update", (request, response) -> usuarioService.update(request, response) );
	}
<<<<<<< HEAD

	private static void delete(String string, Object object) {
		// TODO Auto-generated method stub
		
	}
=======
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
}