package service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

import com.google.gson.Gson;
import com.google.gson.JsonObject;

import dao.ExercicioDAO;
import model.Exercicio;
import spark.Request;
import spark.Response;

public class ExercicioService {
    
    private final ExercicioDAO exercicioDAO;
    private final Gson gson = new Gson();

    public ExercicioService() {
        this.exercicioDAO = new ExercicioDAO();
    }

    public ExercicioService(ExercicioDAO exercicioDAO) {
        this.exercicioDAO = exercicioDAO;
    }

    /*
     * Cadastrar exercício, se necessário
     * Mas isso é baixa prioridade de implementar por enquanto
     */
    public Object add(Request request, Response response) {
        try {
            String nome = request.queryParams("nome");
            String musculo = request.queryParams("musculo");
            String execucao = request.queryParams("execucao");
            String equipamento = request.queryParams("equipamento");

            // Validações
            if (nome == null || nome.isEmpty() || nome.length() > 50 || !nome.matches("^[A-Za-z ]+$")) {
                response.status(400); // 400 Bad Request
                // Esses criarRespostaJson são basicamente um "return"
                criarRespostaJson("Nome deve ter até 50 caracteres e conter apenas letras e espaços.");
            }
            if (musculo == null || musculo.isEmpty()) { // Músculo escolhido virá de input type radio (só um poderá ser escolhido)
                response.status(400); // 400 Bad Request
            }
            if (execucao == null || execucao.isEmpty() || execucao.length() > 255) {
                response.status(400); // 400 Bad Request
                criarRespostaJson("Execução do exercício deve ter até 255 caracteres.");
            }
            if (equipamento == null || equipamento.isEmpty() || equipamento.length() > 255) {
                response.status(400); // 400 Bad Request
                criarRespostaJson("Equipamento do exercício deve ter até 255 caracteres.");
            }
            
            Exercicio exercicio = new Exercicio(nome, musculo, execucao, equipamento);
            int idGerado = exercicioDAO.insert(exercicio); // Insere o exercício e obtém o ID gerado

            // O insert retorna -1 se houver algum erro ao inserir o exercício
            if (idGerado != -1) {
                response.status(201); // 201 Created
                return null; // returns indefinidos por enquanto
            } else {
                response.status(500); // 500 Internal Server Error
                return "Erro ao cadastrar o exercício.";
            }
        } catch (Exception e) {
            response.status(500); // 500 Internal Server Error
            return "Erro ao cadastrar o exercício: " + e.getMessage();
        }
    }

    public Object obterTodosExercicios(Request request, Response response) {
        List<Exercicio> exercicios = exercicioDAO.listar();

        if (exercicios.isEmpty()) {
            response.status(404); // 404 Not Found
        } else {
            response.status(200); // 200 OK
        }

        return gson.toJson(exercicios);
    }

    /*
     * Método pra pegar os exercícios selecionados nos checkboxs
    */
    public Object obterExerciciosPorIds(Request request, Response response) {
        // Pega os parâmetros da requisição (os IDs selecionados no checkbox)
        String[] idsExerciciosSelecionados = request.queryParamsValues("exercicios");

        // Se nenhum exercício foi selecionado, retorne uma lista vazia ou lance uma exceção
        if (idsExerciciosSelecionados == null || idsExerciciosSelecionados.length == 0) {
            response.status(400); // Bad Request
            return new ArrayList<>(); // Ou poderia lançar uma exceção, dependendo do caso
        }

        // Converte os IDs recebidos (que são Strings) para Integers
        List<Integer> ids = Arrays.stream(idsExerciciosSelecionados)
                              .map(Integer::parseInt)
                              .collect(Collectors.toList());

        // Busca os exercícios pelos IDs obtidos
        // Ainda precisamos decidir em que parte isso vai ser usado,
        // Talvez nem vai ser aqui nesse método, veremos
        List<Exercicio> exerciciosSelecionados = exercicioDAO.listarPorIds(ids);

        // Verifica se algum exercício foi encontrado
        if (exerciciosSelecionados.isEmpty()) {
            response.status(404); // 404 Not Found, exercícios não encontrados
        } else {
            response.status(200); // OK
        }

        return exerciciosSelecionados;
    }

    /*
     * Exercício individual pra página InfoExercicio
     */
    public Object obterExercicioPorId(Request request, Response response) {
        int id = Integer.parseInt(request.params(":id"));
        Exercicio exercicio = exercicioDAO.get(id);

        if (exercicio == null) {
            response.status(404); // 404 Not Found
            return gson.toJson("Exercício não encontrado.");
        } else {
            response.status(200); // 200 OK
            return gson.toJson(exercicio); // Converte o exercício para JSON
        }
    }

    public Object update(Request request, Response response) {
        try {
            int id = Integer.parseInt(request.queryParams("id"));
            String nome = request.queryParams("nome");
            String musculo = request.queryParams("musculo");
            String execucao = request.queryParams("execucao");
            String equipamento = request.queryParams("equipamento");

            if (nome == null || nome.isEmpty() || nome.length() > 50) {
                response.status(400);
                return criarRespostaJson("Nome não deve ser vazio e conter até 50 caracteres");
            }
            if (musculo == null || nome.isEmpty()) {
                response.status(400);
                return criarRespostaJson("Um músculo precisa ser especificado");
            }

            if (execucao == null || execucao.isEmpty()) {
                response.status(400);
                return criarRespostaJson("Uma execução precisa ser incluída");
            }
            if (equipamento == null || equipamento.isEmpty()) {
                response.status(400);
                return criarRespostaJson("Um equipamento precisa ser incluído");
            }

            Exercicio exercicio = exercicioDAO.get(id);
            exercicio.setNome(nome);
            exercicio.setMusculo(musculo);
            exercicio.setExecucao(execucao);
            exercicio.setEquipamento(equipamento);
            boolean sucesso = exercicioDAO.update(exercicio);

            if (sucesso) {
				response.status(200);
				return criarRespostaJson("Exercício atualizado com sucesso");
			} else {
				response.status(500);
				return criarRespostaJson("Erro ao atualizar o exercício");
			}
        } catch (NumberFormatException e) {
			response.status(400);
			return criarRespostaJson("ID deve ser um número");
		} catch (Exception e) {
			response.status(500);
			return criarRespostaJson("Erro ao atualizar o exercício: " + e.getMessage());
		}
    }

    public Object remove(Request request, Response response) {
        try {
            int id = Integer.parseInt(request.params(":id"));

            Exercicio exercicio = exercicioDAO.get(id);

            if (exercicio != null) {
				boolean status = exercicioDAO.remove(id);
				if (status) {
					response.status(204); // No Content
					return "Exercício removido com sucesso.";
				}
				else {
					response.status(500);
					return "Não foi possível remover o exercício.";
				}
			}
			else {
				response.status(500);
				return "Não foi possível encontrar o exercício.";
			}
        } catch (NumberFormatException e) {
			response.status(400);
			return "ID deve ser um número";
		} catch (Exception e) {
			response.status(500);
			return "Erro ao deletar exercício: " + e.getMessage();
		}
    }

    /*
	 * Método pra dar uma resposta em JSON pra cada caso
	*/
	private String criarRespostaJson(String mensagem) {
        JsonObject json = new JsonObject();
        json.addProperty("mensagem", mensagem);
        return json.toString();
    }

}