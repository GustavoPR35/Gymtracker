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
            int id_usuario = Integer.parseInt(request.queryParams("idUsuario"));
            int id_criador = Integer.parseInt(request.queryParams("idCriador"));

            // Validações
            if (nome == null || nome.isEmpty() || nome.length() > 50) {
                response.status(400);
                return criarRespostaJson("Nome deve ter até 50 caracteres.");
            }

            Fichas ficha = new Fichas(id_usuario, id_criador, nome);
            int idGerado = fichasDAO.insert(ficha); // Insere a ficha e obtém o ID gerado
 
            // O insert retorna -1 se houver algum erro ao inserir a ficha
            if (idGerado != -1) {
                response.status(201); // Status HTTP 201 Created
                return criarRespostaJson("Ficha salva com sucesso!");
            } else {
                response.status(500); // 500 Internal Server Error
                return criarRespostaJson("Erro ao cadastrar a ficha.");
            }
        } catch (NumberFormatException e) {
            response.status(400);
            return criarRespostaJson("ID do usuário inválido.");
        }
    }

    public Object get(Request request, Response response) {
        try {
            int id_ficha = Integer.parseInt(request.params(":id_ficha"));
            Fichas ficha = fichasDAO.get(id_ficha);
            response.status(200); // 200 OK
            return gson.toJson(ficha);
        } catch (NumberFormatException e) {
            response.status(400);
            return "ID do usuário inválido.";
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

    public Object obterFichaPorIdCriador(Request request, Response response) {
        try {
            int id_criador = Integer.parseInt(request.params(":id_criador"));
            int id_usuario = Integer.parseInt(request.queryParams("idUsuario"));
            Fichas ficha = fichasDAO.getByCreatorId(id_criador, id_usuario);

            if (ficha != null) {
                response.status(200); // OK
                return gson.toJson(ficha);
            }
            else {
                response.status(500);
                return "Não foi possível obter a ficha.";
            }
        } catch (NumberFormatException e) {
			response.status(400);
			return "ID deve ser um número";
		} catch (Exception e) {
			response.status(500);
			return "Erro ao obter ficha: " + e.getMessage();
		}
    }

    /* UPDATE ANTIGO */
    //public Object update(Request request, Response response) {
    //    try {
    //        int id_ficha = Integer.parseInt(request.params(":id_ficha"));
    //        String nome = request.params(":nome");
//
    //        if (nome == null || nome.isEmpty() || nome.length() > 50) {
    //            response.status(400);
    //            return criarRespostaJson("Nome deve ter até 50 caracteres.");
    //        }
//
    //        Fichas ficha = fichasDAO.get(id_ficha);
    //        ficha.setNome(nome);
    //        boolean sucesso = fichasDAO.update(ficha);
    //        
    //        if (sucesso) {
    //            response.status(200);
	//			return criarRespostaJson("Ficha atualizado com sucesso");
	//		} else {
	//			response.status(500);
	//			return criarRespostaJson("Erro ao atualizar a ficha");
	//		}
//
    //    } catch (NumberFormatException e) {
	//		response.status(400);
    //        return criarRespostaJson("ID deve ser um número");
	//	} catch (Exception e) {
	//		response.status(500);
    //        return criarRespostaJson("Erro ao atualizar ficha: ");
    //    }
    //}
    /* */

    @SuppressWarnings("UseSpecificCatch")
    public Object update(Request request, Response response) {
        try {
            int id_ficha = Integer.parseInt(request.params(":id_ficha"));

            // Parse the request body to get the updated data
            Fichas updatedFicha = gson.fromJson(request.body(), Fichas.class);

            boolean status = fichasDAO.updateNome(id_ficha, updatedFicha.getNome());

            if (status) {
                response.status(200); // OK
                return "Ficha atualizada com sucesso.";
            } else {
                response.status(500);
                return "Não foi possível atualizar a ficha.";
            }

        } catch (NumberFormatException e) {
            response.status(400);
            return "ID deve ser um número";
        } catch (Exception e) {
            response.status(500);
            return "Erro ao atualizar ficha: " + e.getMessage();
        }
    }

    public Object remove(Request request, Response response) {
        try {
            int id_ficha = Integer.parseInt(request.params(":id_ficha"));

            Fichas ficha = fichasDAO.get(id_ficha);

            if (ficha != null) {
                boolean status = fichasDAO.delete(id_ficha);
				if (status) {
					response.status(204); // No Content
					return "Ficha removida com sucesso.";
				}
				else {
					response.status(500);
					return "Não foi possível remover a ficha.";
				}
            }
            else {
                response.status(500);
                return "Não foi possível encontrar a ficha.";
            }
        } catch (NumberFormatException e) {
			response.status(400);
			return "ID deve ser um número";
		} catch (Exception e) {
			response.status(500);
			return "Erro ao deletar ficha: " + e.getMessage();
		}
    }

    public Object listar(Request request, Response response) {
        try {
            List<Fichas> fichas = fichasDAO.getAll();

            if (fichas != null && !fichas.isEmpty()) {
                response.status(200); // OK
                return fichas;
            }
            else {
                response.status(404); // Não encontrado
                return "Nenhuma ficha encontrada";
            }
        } catch (Exception e) {
            response.status(500);
            return "Erro ao listar fichas: " + e.getMessage();
        }
    }

    private String criarRespostaJson(String mensagem) {
        JsonObject json = new JsonObject();
        json.addProperty("mensagem", mensagem);
        return json.toString();
    }
}