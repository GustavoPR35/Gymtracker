package service;

import java.util.List;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import dao.ContratoDAO;
import model.Contrato;
import spark.Request;
import spark.Response;

public class ContratoService {
	private final ContratoDAO contratoDAO;
	public ContratoService() {
		this.contratoDAO = new ContratoDAO();
	}
	public ContratoService(ContratoDAO contratoDAO) {
		this.contratoDAO = contratoDAO;
	}
    public Object add(Request request, Response response){
        try {
            Gson gson = new Gson();
            JsonObject novoContrato = gson.fromJson(request.body(), JsonObject.class);
            int idProfissional = novoContrato.get("idProfissional").getAsInt();
            int idUsuario = novoContrato.get("idUsuario").getAsInt();
            int idAnuncio = novoContrato.get("idAnuncio").getAsInt();
            String dataInicio = novoContrato.get("dataInicio").getAsString();
            String dataFim = novoContrato.get("dataFim").getAsString();
            boolean status = novoContrato.get("status").getAsBoolean();
            Contrato contrato = new Contrato(idProfissional, idUsuario, idAnuncio, dataInicio, dataFim, status);
            int idGerado = contratoDAO.insert(contrato);
			// O insert retorna -1 se houver algum erro ao inserir o usuário
	        if (idGerado != -1) {
	            response.status(201); // Status HTTP 201 Created
	            return "{ \"mensagem\": \"Contrato adicionado com sucesso\", \"id\": " + idGerado + " }";
	        } else {
	            response.status(500); // 500 Internal Server Error
	            return "{ \"mensagem\": \"Erro ao adicionar o contrato\" }";
	        }
	    } catch (NumberFormatException e) {
	        response.status(400); // 400 Bad Request
	        return "Código deve ser um número.";
	    } catch (Exception e) {
	        response.status(500); // 500 Internal Server Error
	        return "Erro ao cadastrar o contrato: " + e.getMessage();
	    }
    }
    public Object remove(Request request, Response response) {
        try {
            int id_contrato = Integer.parseInt(request.params(":id"));
            boolean status = contratoDAO.remove(id_contrato);
            if (status) {
                response.status(204); // No Content
                return "Contrato removido com sucesso.";
            }
            else {
                response.status(500);
                return "Não foi possível remover o contrato.";
            }
        } catch (NumberFormatException e) {
			response.status(400);
			return "ID deve ser um número";
		} catch (Exception e) {
			response.status(500);
			return "Erro ao deletar contrato: " + e.getMessage();
		}
    }
	public Object list(Request request, Response response){
        try {
			List<Contrato> contratos = contratoDAO.listar();
            if (contratos != null && !contratos.isEmpty()) {
                response.status(200); // OK
                return contratos;
            }
            else {
                response.status(404); // Não encontrado
                return "Nenhum contrato encontrado";
            }
        } catch (Exception e) {
            response.status(500);
            return "Erro ao listar contratos: " + e.getMessage();
        }
    }
	public Object listById(Request request, Response response){
        try {
			int idProfissional = Integer.parseInt(request.params(":id"));
			List<Contrato> contratos = contratoDAO.getAllById(idProfissional);
            if (contratos != null && !contratos.isEmpty()) {
                response.status(200); // OK
                return new Gson().toJson(contratos);
            }
            else {
                response.status(404); // Não encontrado
                return "Nenhum contrato encontrado";
            }
        } catch (Exception e) {
            response.status(500);
            return "Erro ao listar contratos: " + e.getMessage();
        }
	}
}
