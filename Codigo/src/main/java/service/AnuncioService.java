package service;

import com.google.gson.Gson;
import com.google.gson.JsonObject;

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
}
