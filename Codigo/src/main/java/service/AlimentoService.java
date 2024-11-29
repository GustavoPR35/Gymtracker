package service;
import java.util.List;
import com.google.gson.Gson;
import model.Alimento;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import dao.AlimentoDAO;
import spark.Request;
import spark.Response;

public class AlimentoService {
	private final AlimentoDAO alimentoDAO;
	public AlimentoService() {
		this.alimentoDAO = new AlimentoDAO();
	}
	public AlimentoService(AlimentoDAO alimentoDAO) {
		this.alimentoDAO = alimentoDAO;
	}
	public Object add(Request request, Response response){
		JsonObject jsonObject = JsonParser.parseString(request.body()).getAsJsonObject();
		Alimento novoAlimento = new Alimento();
		novoAlimento.setNome(jsonObject.get("nome").getAsString());
		novoAlimento.setCalorias(jsonObject.get("calorias").getAsInt());
		novoAlimento.setCarboidratos(jsonObject.get("carboidratos").getAsDouble());
		novoAlimento.setProteinas(jsonObject.get("proteinas").getAsDouble());
		novoAlimento.setGordura(jsonObject.get("gordura").getAsDouble());
		int idGerado = alimentoDAO.insert(novoAlimento);
		// O insert retorna -1 se houver algum erro ao inserir o usuário
		if (idGerado != -1) {
			response.status(201); // Status HTTP 201 Created
			return "{ \"mensagem\": \"Anuncio adicionado com sucesso\", \"id\": " + idGerado + " }";
		} else {
			response.status(500); // 500 Internal Server Error
			return "{ \"mensagem\": \"Erro ao adicionar o alimento\" }";
		}
	}
	public Object getAlimentos(Request request, Response response) {
		List<Alimento> alimentos = alimentoDAO.listar();
		response.type("application/json");
		return new Gson().toJson(alimentos);
	}
}
