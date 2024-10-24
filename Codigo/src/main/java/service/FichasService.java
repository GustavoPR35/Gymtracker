package service;

import java.util.List;

import com.google.gson.Gson;
import com.google.gson.JsonObject;

import dao.FichasDAO;
import model.Fichas;
import spark.Request;
import spark.Response;

public class FichasService {
    
    private final FichasDAO fichasDAO;
    private final Gson gson = new Gson();

    public FichasService() {
        this.fichasDAO = new FichasDAO();
    }

    public FichasService(FichasDAO fichasDAO) {
        this.fichasDAO = fichasDAO;
    }

    public Object add(Request request, Response response) {
        try {
            String nome = request.queryParams("nome");
            int id_usuario = Integer.parseInt(request.queryParams("id_usuario"));

            // Validações
            if (nome == null || nome.isEmpty() || nome.length() > 50) {
                response.status(400);
                JsonObject jsonResponse = new JsonObject();
                jsonResponse.addProperty("mensagem", "Nome deve ter até 50 caracteres.");
                return jsonResponse.toString();
            }

            Fichas ficha = new Fichas(id_usuario, nome);
            int idGerado = fichasDAO.insert(ficha); // Insere a ficha e obtém o ID gerado

            // O insert retorna -1 se houver algum erro ao inserir a ficha
            if (idGerado != -1) {
                response.status(201); // Status HTTP 201 Created
                JsonObject jsonResponse = new JsonObject();
                jsonResponse.addProperty("mensagem", "Ficha salva com sucesso!");
                return jsonResponse.toString();
            } else {
                response.status(500); // 500 Internal Server Error
                JsonObject jsonResponse = new JsonObject();
                jsonResponse.addProperty("mensagem", "Erro ao cadastrar a ficha.");
                return jsonResponse.toString();
            }
        } catch (NumberFormatException e) {
            response.status(400);
            JsonObject jsonResponse = new JsonObject();
            jsonResponse.addProperty("mensagem", "ID do usuário inválido.");
            return jsonResponse.toString();
        }
    }

    public Object obterFichasPorIdUsuario(Request request, Response response) {
        try {
            int id_usuario = Integer.parseInt(request.params(":id_usuario"));
            List<Fichas> fichas = fichasDAO.getAllById(id_usuario);

            response.status(200); // 200 OK
            return gson.toJson(fichas);
        } catch (NumberFormatException e) {
            response.status(400);
            return "ID do usuário inválido.";
        }
    }

}
