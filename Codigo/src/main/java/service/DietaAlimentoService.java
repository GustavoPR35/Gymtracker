package service;

import java.util.List;
import model.AlimentoDieta;
import com.google.gson.Gson;
import dao.DietaAlimentoDAO;
import spark.Request;
import spark.Response;

public class DietaAlimentoService {
	private final DietaAlimentoDAO dietaAlimentoDAO;
	public DietaAlimentoService() {
		this.dietaAlimentoDAO = new DietaAlimentoDAO();
	}
	public DietaAlimentoService(DietaAlimentoDAO dietaAlimentoDAO) {
		this.dietaAlimentoDAO = dietaAlimentoDAO;
	}
	public Object adicionar(Request request, Response response) {
	    try {
	        String body = request.body();
	        Gson gson = new Gson();
	        AlimentoDieta alimentoDTO = gson.fromJson(body, AlimentoDieta.class);
	        int idDieta = alimentoDTO.getIdDieta();
	        int idAlimento = alimentoDTO.getIdAlimento();
	        double quantidade = alimentoDTO.getQuantidade();
	        dietaAlimentoDAO.insert(idDieta, idAlimento, quantidade);
	        response.status(200);
	        return "{ \"mensagem\": \"Alimento adicionado à dieta com sucesso!\" }";
	    } catch (Exception e) {
	        response.status(500);
	        return "{ \"mensagem\": \"Erro ao adicionar alimento: " + e.getMessage() + "\" }";
	    }
	}
	public Object atualizar(Request request, Response response) {
	    try {
			String body = request.body();
			Gson gson = new Gson();
			AlimentoDieta alimentoDTO = gson.fromJson(body, AlimentoDieta.class);
	        int id = alimentoDTO.getId();
	        double quantidade = alimentoDTO.getQuantidade();
	        dietaAlimentoDAO.update(id, quantidade);
	        response.status(200);
	        return "{ \"mensagem\": \"Quantidade atualizada com sucesso!\" }";
	    } catch (Exception e) {
	        response.status(500);
	        return "{ \"mensagem\": \"Erro ao alterar a quantidade: " + e.getMessage() + "\" }";
	    }
	}
	public Object remover(Request request, Response response) {
	    try {
			String body = request.body();
			Gson gson = new Gson();
			AlimentoDieta alimentoDTO = gson.fromJson(body, AlimentoDieta.class);
	        int id = alimentoDTO.getId();
	        dietaAlimentoDAO.remove(id);
	        response.status(200);
	        return "{ \"mensagem\": \"Alimento removido da dieta com sucesso!\" }";
	    } catch (Exception e) {
	        response.status(500);
	        return "{ \"mensagem\": \"Erro ao remover alimento: " + e.getMessage() + "\" }";
	    }
	}
	public Object listar(Request request, Response response) {
	    try {
	        int idDieta = Integer.parseInt(request.queryParams("id_dieta"));
	        List<AlimentoDieta> alimentos = dietaAlimentoDAO.listar(idDieta);
	        response.type("application/json");
	        return new Gson().toJson(alimentos);
	    } catch (Exception e) {
	        response.status(500);
	        return "{ \"mensagem\": \"Erro ao listar alimentos: " + e.getMessage() + "\" }";
	    }
	}
	public Object removerAll(Request request, Response response){
		try {
			int idDieta = Integer.parseInt(request.params(":id"));
			boolean res = dietaAlimentoDAO.removeAll(idDieta);
			if(res){
				response.status(200);
				return "{ \"mensagem\": \"Alimentos removidos da dieta com sucesso!\" }";
			} else {
				response.status(400);
				return "{ \"mensagem\": \"Erro ao remover os alimentos da dieta\" }";
			}
		} catch (Exception e) {
			response.status(500);
			return "{ \"mensagem\": \"Erro ao remover alimentos: " + e.getMessage() + "\" }";
		}
	}
	public Object contarAlimentos(Request request, Response response){
		try {
			int idDieta = Integer.parseInt(request.params(":id"));
			int quantidadeAlimentos = dietaAlimentoDAO.contarAlimentos(idDieta);
			return quantidadeAlimentos;
		} catch (Exception e) {
			response.status(500);
			return "{ \"mensagem\": \"Erro ao contar alimentos: " + e.getMessage() + "\" }";
		}
	}
}
