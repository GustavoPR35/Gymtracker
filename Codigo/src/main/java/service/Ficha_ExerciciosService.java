package service;

import java.sql.SQLException;
import java.util.List;
import java.util.stream.Collectors;

import com.google.gson.Gson;
import com.google.gson.JsonObject;

import dao.ExercicioDAO;
import dao.Ficha_ExerciciosDAO;
import model.Exercicio;
import model.Ficha_Exercicios;
import spark.Request;
import spark.Response;

public class Ficha_ExerciciosService {
    
    private final Ficha_ExerciciosDAO ficha_exerciciosDAO;
    private final ExercicioDAO exercicioDAO;
    private final Gson gson = new Gson();

    public Ficha_ExerciciosService() {
        this.ficha_exerciciosDAO = new Ficha_ExerciciosDAO();
        this.exercicioDAO = new ExercicioDAO();
    }

    public Ficha_ExerciciosService(Ficha_ExerciciosDAO ficha_exerciciosDAO, ExercicioDAO exercicioDAO) {
        this.ficha_exerciciosDAO = ficha_exerciciosDAO;
        this.exercicioDAO = exercicioDAO;
    }

    public Object add(Request request, Response response) {
        try {
            int id_ficha = Integer.parseInt(request.queryParams("id_ficha"));
            int id_exercicio = Integer.parseInt(request.queryParams("id_exercicio"));
            String diaSemana = request.queryParams("dia_semana");

            // Verifica se a combinação de id_ficha, id_exercicio e diaSemana já existe
            if (ficha_exerciciosDAO.exists(id_ficha, id_exercicio, diaSemana)) {
                response.status(409); // Status HTTP 409 Conflict
                return "Exercício já cadastrado para este dia.";
            }

            Ficha_Exercicios ficha_exercicio = new Ficha_Exercicios(id_ficha, id_exercicio, diaSemana);
            int idGerado = ficha_exerciciosDAO.insert(ficha_exercicio); // Insere a ficha e obtém o ID gerado

            // O insert retorna -1 se houver algum erro ao inserir a ficha
            if (idGerado != -1) {
                response.status(201); // Status HTTP 201 Created
                response.redirect("/pages/Home.html");
                return null;
            } else {
                response.status(500); // 500 Internal Server Error
                return "Erro ao cadastrar a ficha.";
            }
        } catch (NumberFormatException e) {
            response.status(400);
            return "ID do usuário inválido.";
        } catch (SQLException e) {
            response.status(500);
            return "Erro ao cadastrar a ficha: " + e.getMessage();
        } catch (Exception e) {
            response.status(500);
            return "Erro ao cadastrar a ficha: " + e.getMessage();
        }
    }

    /* UPDATE ANTIGO, TALVEZ EU PRECISE USAR DPS */
    //public Object update(Request request, Response response) {
    //    try {
    //        int id_ficha = Integer.parseInt(request.queryParams("id_ficha"));
    //        int id_exercicio = Integer.parseInt(request.queryParams("id_exercicio"));
    //        String diaSemana = request.queryParams("dia_semana");
    //        int series = Integer.parseInt(request.queryParams("series"));
    //        int repeticoes = Integer.parseInt(request.queryParams("repeticoes"));
    //        String observacoes = request.queryParams("observacoes");
    //        
    //        Ficha_Exercicios ficha_exercicio = ficha_exerciciosDAO.get(id_ficha);
//
    //        if (ficha_exercicio == null) {
    //            response.status(404); // 404 Not Found
    //            return "Ficha de exercícios não encontrada.";
    //        }
//
    //        ficha_exercicio.setIdExercicio(id_exercicio);
    //        ficha_exercicio.setDiaSemana(diaSemana);
    //        ficha_exercicio.setSeries(series);
    //        ficha_exercicio.setRepeticoes(repeticoes);
    //        ficha_exercicio.setObservacoes(observacoes);
//
    //        boolean sucesso = ficha_exerciciosDAO.update(ficha_exercicio);
//
    //        if (sucesso) {
    //            response.status(200); // 200 OK
    //            return null;
    //        } else {
    //            response.status(500); // 500 Internal Server Error
    //            return criarRespostaJson("Erro ao atualizar a ficha de exercícios.");
    //        }
//
    //    } catch (NumberFormatException e) {
    //        response.status(400);
    //        return "ID do usuário inválido.";
    //    }
    //}

    @SuppressWarnings("UseSpecificCatch") /* Exception vive dando warning ali embaixo */
    public Object update(Request request, Response response) {
        try {
            int id_ficha = Integer.parseInt(request.params(":id_ficha"));
            int id_exercicio = Integer.parseInt(request.params(":id_exercicio"));
            String diaSemana = request.params(":dia_semana");

            JsonObject jsonObject = gson.fromJson(request.body(), JsonObject.class);
            int reps = jsonObject.get("reps").getAsInt();
            int sets = jsonObject.get("sets").getAsInt();
            double peso = jsonObject.get("peso").getAsDouble();
            String observacoes = jsonObject.get("observacoes").getAsString();

            if (observacoes.isEmpty()) {
                observacoes = "Nenhuma observação";
            }

            boolean status = ficha_exerciciosDAO.update(id_ficha, id_exercicio, diaSemana, reps, sets, peso, observacoes);

            if (status) {
                response.status(200); // OK
                return "Exercício atualizado com sucesso.";
            } else {
                response.status(500);
                return "Não foi possível atualizar o exercício.";
            }

        } catch (NumberFormatException e) {
            response.status(400);
            return "ID deve ser um número";
        } catch (Exception e) {
            response.status(500);
            return "Erro ao atualizar exercício: " + e.getMessage();
        }
    }

    public Object obterExerciciosPorFichaId(Request request, Response response) {
        try {
            int idFicha = Integer.parseInt(request.params(":id"));
            List<Ficha_Exercicios> fichaExercicios = ficha_exerciciosDAO.getByFichaId(idFicha);

            // Adiciona os detalhes dos exercícios
            List<ExercicioDetalhado> exerciciosDetalhados = fichaExercicios.stream().map(fichaExercicio -> {
                Exercicio exercicio = exercicioDAO.get(fichaExercicio.getIdExercicio());
                return new ExercicioDetalhado(
                    exercicio.getId(),
                    exercicio.getNome(),
                    exercicio.getRegiao(),
                    exercicio.getEquipamento(),
                    fichaExercicio.getDiaSemana(),
                    fichaExercicio.getRepeticoes(),
                    fichaExercicio.getSeries(),
                    fichaExercicio.getPeso(),
                    fichaExercicio.getObservacoes()
                );
            }).collect(Collectors.toList());

            response.status(200); // 200 OK
            return gson.toJson(exerciciosDetalhados);
        } catch (NumberFormatException e) {
            response.status(400);
            return "ID da ficha inválido.";
        }
    }

    public Object remove(Request request, Response response) {
        try {
            int id_ficha = Integer.parseInt(request.params(":id_ficha"));
            int id_exercicio = Integer.parseInt(request.params(":id_exercicio"));
            String diaSemana = request.params(":dia_semana");

            boolean status = ficha_exerciciosDAO.delete(id_ficha, id_exercicio, diaSemana);

            if (status) {
                response.status(200); // No Content
                return "Exercício removido com sucesso.";
            }
            else {
                response.status(500);
                return "Não foi possível remover o exercício.";
            }

        } catch (NumberFormatException e) {
			response.status(400);
			return "ID deve ser um número";
		} catch (Exception e) {
			response.status(500);
			return "Erro ao deletar exercício: " + e.getMessage();
		}
    }

    public Object listar(Request request, Response response) {
        try {
            List<Ficha_Exercicios> exerciciosDaFicha = ficha_exerciciosDAO.getAll();

            if (exerciciosDaFicha != null && !exerciciosDaFicha.isEmpty()) {
                response.status(200); // OK
                return exerciciosDaFicha;
            }
            else {
                response.status(404);
                return "Nenhum exercício das fichas encotrado.";
            }
        } catch (Exception e) {
    	    response.status(500);
    	    return "Erro ao listar exercícios das fichas: " + e.getMessage();
    	}
    }

    // Classe interna para representar os detalhes do exercício
    private class ExercicioDetalhado {
        @SuppressWarnings("unused")
        private final int id_exercicio;
        @SuppressWarnings("unused")
        private final String nome;
        @SuppressWarnings("unused")
        private final String regiao;
        @SuppressWarnings("unused")
        private final String equipamento;
        @SuppressWarnings("unused")
        private final String diadasemana;
        @SuppressWarnings("unused")
        private final int reps;
        @SuppressWarnings("unused")
        private final int sets;
        @SuppressWarnings("unused")
        private final double peso;
        @SuppressWarnings("unused")
        private final String observacoes;

        public ExercicioDetalhado(int id, String nome, String regiao, String equipamento, String diadasemana, int reps, int sets, double peso, String observacoes) {
            this.id_exercicio = id;
            this.nome = nome;
            this.regiao = regiao;
            this.equipamento = equipamento;
            this.diadasemana = diadasemana;
            this.reps = reps;
            this.sets = sets;
            this.peso = peso;
            this.observacoes = observacoes;
        }
    }

    /*
	 * Método pra dar uma resposta em JSON pra cada caso
	*/
	//private String criarRespostaJson(String mensagem) {
    //    JsonObject json = new JsonObject();
    //    json.addProperty("mensagem", mensagem);
    //    return json.toString();
    //}
}