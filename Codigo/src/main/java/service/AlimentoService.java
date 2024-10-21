package service;
import java.util.List;

import com.google.gson.Gson;
import model.Alimento;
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
	public Object getAlimentos(Request request, Response response) {
		List<Alimento> alimentos = alimentoDAO.getAll();
		response.type("application/json");
		return new Gson().toJson(alimentos);
	}
	

}
