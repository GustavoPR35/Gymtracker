package service;

import com.google.gson.Gson;
import com.google.gson.JsonObject;

import dao.ProfissionalDAO;
import model.Profissional;
import spark.Request;
import spark.Response;

public class ProfissionalService {
    private final ProfissionalDAO profissionalDAO;
    public ProfissionalService(){
        this.profissionalDAO = new ProfissionalDAO();
    }
    public ProfissionalService(ProfissionalDAO profissionalDAO){
        this.profissionalDAO = profissionalDAO;
    }
    public Object add(Request request, Response response){
        try {
            Gson gson = new Gson();
            JsonObject json = gson.fromJson(request.body(), JsonObject.class);
            int id = json.get("id").getAsInt();
            int isPersonal = json.get("isPersonal").getAsInt();
            int isNutri = json.get("isNutri").getAsInt();
            String crn = isNutri == 1 ? json.get("crn").getAsString() : null;	        
			Profissional profissional = new Profissional(id, isPersonal == 1 ? true : false, isNutri == 1 ? true : false, crn);
            int idGerado = profissionalDAO.insert(profissional);
			// O insert retorna -1 se houver algum erro ao inserir o usuário
	        if (idGerado != -1) {
	            response.status(201); // Status HTTP 201 Created
	            return "{ \"mensagem\": \"Profissional adicionado com sucesso\", \"id\": " + idGerado + " }";
	        } else {
	            response.status(500); // 500 Internal Server Error
	            return "{ \"mensagem\": \"Erro ao adicionar o profissional\" }";
	        }
	    } catch (NumberFormatException e) {
	        response.status(400); // 400 Bad Request
	        return "Código deve ser um número.";
	    } catch (Exception e) {
	        response.status(500); // 500 Internal Server Error
	        return "Erro ao cadastrar o profissional: " + e.getMessage();
	    }
    }
    public Object get(Request request, Response response){
    	try {
			int id = Integer.parseInt(request.params(":id"));

			Profissional profissional = profissionalDAO.get(id);

			if (profissional != null) {
				response.type("application/json");
				return new Gson().toJson(profissional);
			}
			else {
				response.status(500);
				return "Não foi possível encontrar o profissional.";
			}
		} catch (NumberFormatException e) {
			response.status(400);
			return "ID deve ser um número";
		} catch (Exception e) {
			response.status(500);
			return "Erro ao buscar profissional: " + e.getMessage();
		}
    }
    public Object getPerm(Request request, Response response){
    	try {
			int id = Integer.parseInt(request.params(":id"));

			Profissional profissional = profissionalDAO.getPerm(id);

			if (profissional != null) {
				response.type("application/json");
				return new Gson().toJson(profissional);
			}
			else {
				response.status(500);
				return "Não foi possível encontrar o profissional.";
			}
		} catch (NumberFormatException e) {
			response.status(400);
			return "ID deve ser um número";
		} catch (Exception e) {
			response.status(500);
			return "Erro ao buscar profissional: " + e.getMessage();
		}
    }
	public Object remove(Request request, Response response) {
		try {
        	int id_profissional = Integer.parseInt(request.params(":id"));
			boolean status = profissionalDAO.remove(id_profissional);
        	if (status) {
                response.status(204); // No Content
                return "Profissional removido com sucesso.";
			} else {
				response.status(500);
				return "Não foi possível remover o profissional.";
			}
		} catch (NumberFormatException e) {
			response.status(400);
			return "ID deve ser um número";
		} catch (Exception e) {
			response.status(500);
			return "Erro ao deletar profissional: " + e.getMessage();
		}
	}
}
