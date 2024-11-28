package service;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import dao.SelecionadosDAO;
import model.Selecionados;
import spark.Request;
import spark.Response;

public class SelecionadosService {
    private final SelecionadosDAO selecionadosDAO;
    public SelecionadosService(){
        this.selecionadosDAO = new SelecionadosDAO();
    }
    public SelecionadosService(SelecionadosDAO selecionadosDAO){
        this.selecionadosDAO = selecionadosDAO;
    }
    public Object add(Request request, Response response){
        try {
            Gson gson = new Gson();
            JsonObject json = gson.fromJson(request.body(), JsonObject.class);
            int id = json.get("id").getAsInt();        
            Selecionados selecao = new Selecionados(id);
            int idGerado = selecionadosDAO.insert(selecao);
			// O insert retorna -1 se houver algum erro ao inserir o usuário
	        if (idGerado != -1) {
	            response.status(201); // Status HTTP 201 Created
	            return "{ \"mensagem\": \"Selecionado adicionado com sucesso\", \"id\": " + idGerado + " }";
	        } else {
	            response.status(500); // 500 Internal Server Error
	            return "{ \"mensagem\": \"Erro ao adicionar a selecao\" }";
	        }
	    } catch (NumberFormatException e) {
	        response.status(400); // 400 Bad Request
	        return "Código deve ser um número.";
	    } catch (Exception e) {
	        response.status(500); // 500 Internal Server Error
	        return "Erro ao cadastrar a selecao: " + e.getMessage();
	    }
    }
    public Object get(Request request, Response response){
    	try {
			int id = Integer.parseInt(request.params(":id"));

			Selecionados selecionado = selecionadosDAO.get(id);

			if (selecionado != null) {
				response.type("application/json");
				return new Gson().toJson(selecionado);
			}
			else {
				response.status(500);
				return "Não foi possível encontrar o selecionado.";
			}
		} catch (NumberFormatException e) {
			response.status(400);
			return "ID deve ser um número";
		} catch (Exception e) {
			response.status(500);
			return "Erro ao buscar selecionado: " + e.getMessage();
		}
    }
    public Object update(Request request, Response response) {
	    try {
			String body = request.body();
			Gson gson = new Gson();
			Selecionados selecao = gson.fromJson(body, Selecionados.class);
	        selecionadosDAO.update(selecao);
	        response.status(200);
	        return "{ \"mensagem\": \"Quantidade atualizada com sucesso!\" }";
	    } catch (Exception e) {
	        response.status(500);
	        return "{ \"mensagem\": \"Erro ao alterar a quantidade: " + e.getMessage() + "\" }";
	    }
	}
}
