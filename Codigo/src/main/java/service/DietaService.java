package service;

<<<<<<< HEAD
import java.util.List;

import com.google.gson.Gson;

=======
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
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
<<<<<<< HEAD
    public Object getDietaById(Request request, Response response) {
    	
        try {
        	int id = Integer.parseInt(request.params(":id"));
            Dieta dieta = dietaDAO.get(id);
            if (dieta != null) {
                response.status(200);
                return new Gson().toJson(dieta); // Certifique-se de ter a biblioteca Gson
            } else {
                response.status(404); // Not Found
                return "{ \"mensagem\": \"Dieta não encontrada\" }";
            }
        } catch (Exception e) {
            response.status(500); // Internal Server Error
            return "{ \"mensagem\": \"Erro ao buscar dieta: " + e.getMessage() + "\" }";
        }
    }
    public Object getDietasPorUsuario(Request request, Response response) {
        try {
            int idUsuario = Integer.parseInt(request.queryParams("id_usuario"));
            List<Dieta> dietas = dietaDAO.getDietasByUsuario(idUsuario);
            response.status(200);
            return new Gson().toJson(dietas);
        } catch (NumberFormatException e) {
            response.status(400);
            return "{ \"mensagem\": \"ID de usuário inválido: " + e.getMessage() + "\" }";
        } catch (Exception e) {
            response.status(500);
            return "{ \"mensagem\": \"Erro ao buscar dietas: " + e.getMessage() + "\" }";
        }
    }
=======

    public Dieta obterDieta(int id) {
        return dietaDAO.get(id);
    }

>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
}
