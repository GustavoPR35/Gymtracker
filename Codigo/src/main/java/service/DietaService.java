package service;

import dao.DietaDAO;
import model.Dieta;
import spark.Request;
import spark.Response;

public class DietaService {
	private final DietaDAO dietaDAO;
	
	public DietaService() {
		this.dietaDAO = new DietaDAO();
	}
	
	public DietaService(DietaDAO dietaDAO) {
		this.dietaDAO = dietaDAO;
	}
    public Object criarDieta(Request request, Response response) {
        try {
            String nome = request.queryParams("nome");
            int idUsuario = Integer.parseInt(request.queryParams("id_usuario"));
            System.out.println("ID do usuario: " + idUsuario);

            Dieta novaDieta = new Dieta(nome, idUsuario, 0, 0.0, 0.0, 0.0);
            int idGerado = dietaDAO.insert(novaDieta);

            if (idGerado != -1) {
                response.status(201); // Created
                return "{ \"mensagem\": \"Dieta criada com sucesso\", \"id\": " + idGerado + " }";
            } else {
                response.status(500); // Internal Server Error
                return "{ \"mensagem\": \"Erro ao criar a dieta\" }";
            }
        } catch (NumberFormatException e) {
            response.status(400); // Bad Request
            return "{ \"mensagem\": \"ID do usuário deve ser um número\" }";
        } catch (Exception e) {
            response.status(500); // Internal Server Error
            return "{ \"mensagem\": \"Erro ao criar a dieta: " + e.getMessage() + "\" }";
        }
    }

    public Dieta obterDieta(int id) {
        return dietaDAO.get(id);
    }

}
