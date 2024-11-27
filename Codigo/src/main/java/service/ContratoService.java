package service;

import java.sql.Date;
import com.google.gson.Gson;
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
            Contrato novoContrato = gson.fromJson(request.body(), Contrato.class);
            int idProfissional = novoContrato.getIdProfissional();
            int idUsuario = novoContrato.getIdUsuario();
            int idAnuncio = novoContrato.getIdAnuncio();
            Date dataInicio = novoContrato.getDataInicio();
            Date dataFim = novoContrato.getDataFim();
            boolean status = novoContrato.getStatus();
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
}
