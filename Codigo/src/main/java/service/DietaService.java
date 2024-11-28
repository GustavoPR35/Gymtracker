package service;

import java.util.List;

import com.google.gson.Gson;

import dao.DietaDAO;
import model.AlimentoDieta;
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
            int idCriador = Integer.parseInt(request.queryParams("id_criador"));
            Dieta novaDieta = new Dieta(nome, idUsuario, 0, 0.0, 0.0, 0.0, idCriador);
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
    public Object getDietaById(Request request, Response response) {
        try {
        	int id_dieta = Integer.parseInt(request.params(":id_dieta"));
            Dieta dieta = dietaDAO.get(id_dieta);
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
    public Object getDietaByCriador(Request request, Response response) {
        try {
        	int id_criador = Integer.parseInt(request.params(":id_criador"));
            int id_usuario = Integer.parseInt(request.queryParams("idUsuario"));
            Dieta dieta = dietaDAO.getByCreatorId(id_criador, id_usuario);
            if (dieta != null) {
                response.status(200);
                return new Gson().toJson(dieta);
            } else {
                response.status(404);
                return "{ \"mensagem\": \"Dieta não encontrada\" }";
            }
        } catch (Exception e) {
            response.status(500);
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
	public Object atualizarMacros(Request request, Response response) {
		try {
			String body = request.body();
			Gson gson = new Gson();
			AlimentoDieta alimentoDTO = gson.fromJson(body, AlimentoDieta.class);
			int idDieta = alimentoDTO.getIdDieta(); // Pegando o idDieta do parâmetro da URL
			// Chame o método que atualiza os macros na tabela de dietas
			Dieta dietaAtualizada = dietaDAO.atualizarMacros(idDieta);
            gson = new Gson();
			response.status(200);
			return gson.toJson(dietaAtualizada);
		} catch (Exception e) {
			response.status(500);
			return "{ \"mensagem\": \"Erro ao atualizar macros: " + e.getMessage() + "\" }";
		}
	}
    public Object verifyOwner(Request request, Response response) {
        try{
            int idUsuario = Integer.parseInt(request.queryParams("id_usuario"));
            int idDieta = Integer.parseInt(request.queryParams("id_dieta"));
            boolean res = dietaDAO.verifyOwner(idUsuario, idDieta);
            if (!res) {
                response.status(401);
                return "Usuário não autorizado a acessar esta dieta.";
            }
            response.status(200);
            return "Acesso autorizado.";
        } catch (Exception e) {
            response.status(500);
            return "Erro no servidor ao verificar a propriedade da dieta.";
        }
    }
    public Object deletarDieta(Request request, Response response){
        try {
            int idDieta = Integer.parseInt(request.params(":id"));
            boolean res = dietaDAO.remove(idDieta);
            if(res){
                response.status(200);
                return "Dieta removida com sucesso";
            } else {
                response.status(400);
                return "Erro ao remover dieta";
            }
        } catch (Exception e) {
            response.status(500);
            return "Erro no servidor ao tentar remover a dieta";
        }
    }
}
