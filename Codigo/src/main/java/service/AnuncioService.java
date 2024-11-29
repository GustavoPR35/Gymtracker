package service;

import java.util.List;

import com.google.gson.Gson;
import dao.AnunciosDAO;
import model.Anuncios;
import spark.Request;
import spark.Response;

public class AnuncioService {
	private final AnunciosDAO anuncioDAO;
	public AnuncioService() {
		this.anuncioDAO = new AnunciosDAO();
	}
	public AnuncioService(AnunciosDAO anuncioDAO) {
		this.anuncioDAO = anuncioDAO;
	}
    public Object add(Request request, Response response){
        try {
            Gson gson = new Gson();
            Anuncios novoAnuncio = gson.fromJson(request.body(), Anuncios.class);
            int idProfissional = novoAnuncio.getProfissionalId();
            String tipoServico = novoAnuncio.getTipoServico();
            String descricao = novoAnuncio.getDescricao();
            double preco = novoAnuncio.getPreco();
            Anuncios anuncio = new Anuncios(idProfissional, tipoServico, descricao, preco, true);
            int idGerado = anuncioDAO.insert(anuncio);
			// O insert retorna -1 se houver algum erro ao inserir o usuário
	        if (idGerado != -1) {
	            response.status(201); // Status HTTP 201 Created
	            return "{ \"mensagem\": \"Anuncio adicionado com sucesso\", \"id\": " + idGerado + " }";
	        } else {
	            response.status(500); // 500 Internal Server Error
	            return "{ \"mensagem\": \"Erro ao adicionar o anuncio\" }";
	        }
	    } catch (NumberFormatException e) {
	        response.status(400); // 400 Bad Request
	        return "Código deve ser um número.";
	    } catch (Exception e) {
	        response.status(500); // 500 Internal Server Error
	        return "Erro ao cadastrar o anuncio: " + e.getMessage();
	    }
    }
	public Object get(Request request, Response response) {
		try {
			int idAnuncio = Integer.parseInt(request.params(":id"));
			Anuncios anuncio = anuncioDAO.get(idAnuncio);
			if(anuncio != null){
				response.status(200);
				return new Gson().toJson(anuncio);
			} else {
				response.status(404); // Não encontrado
                return "Nenhum anuncio encontrado";
			}
		} catch (Exception e) {
            response.status(500);
            return "Erro ao pegar anuncio: " + e.getMessage();
        }
	}
	public Object remove(Request request, Response response) {
		try {
        	int id_anuncio = Integer.parseInt(request.params(":id"));
			boolean status = anuncioDAO.remove(id_anuncio);
        	if (status) {
                response.status(204); // No Content
                return "Anuncio removido com sucesso.";
			} else {
				response.status(500);
				return "Não foi possível remover o anuncio.";
			}
		} catch (NumberFormatException e) {
			response.status(400);
			return "ID deve ser um número";
		} catch (Exception e) {
			response.status(500);
			return "Erro ao deletar anuncio: " + e.getMessage();
		}
	}
	public Object listar(Request request, Response response) {
		try {
        	List<Anuncios> anuncios =  anuncioDAO.listar();
			
        	if (anuncios != null && !anuncios.isEmpty()) {
				response.type("application/json");
				return new Gson().toJson(anuncios);
        	} else {
        	    response.status(404); // Não encontrado
        	    return "Nenhum anuncio encontrado.";
        	}
    	} catch (Exception e) {
    	    response.status(500);
    	    return "Erro ao listar anuncios: " + e.getMessage();
    	}
	}
}
