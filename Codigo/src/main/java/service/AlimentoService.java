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
<<<<<<< HEAD
		List<Alimento> alimentos = alimentoDAO.listar();
		response.type("application/json");
		return new Gson().toJson(alimentos);
	}
=======
		List<Alimento> alimentos = alimentoDAO.getAll();
		response.type("application/json");
		return new Gson().toJson(alimentos);
	}
	

>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
}
