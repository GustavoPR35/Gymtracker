package dao;

import java.sql.Array;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import model.Exercicio;

public class ExercicioDAO extends DAO {
    
    public ExercicioDAO() {
        super();
        conectar();
    }

    @Override
    public void close() {
        super.close();
    }

    public int insert(Exercicio exercicio) {
        int generatedId = -1;
        String sql = "INSERT INTO exercicio (nome, musculo, execucao, equipamento) VALUES (?, ?, ?, ?)";

        try (PreparedStatement pst = conexao.prepareStatement(sql, PreparedStatement.RETURN_GENERATED_KEYS)) {
            // Definindo os valores dos parâmetros
            pst.setString(1, exercicio.getNome());
            pst.setString(2, exercicio.getMusculo());
            pst.setString(3, exercicio.getExecucao());
            pst.setString(4, exercicio.getEquipamento());

            // Executando a inserção
            int rowsAffected = pst.executeUpdate();
            if (rowsAffected > 0) {
                try (ResultSet generatedKeys = pst.getGeneratedKeys()) {
                    if (generatedKeys.next()) {
                        generatedId = generatedKeys.getInt(1); // Obtém o ID gerado
                        return generatedId;
                    }
                }
            }

        } catch (SQLException e) {
            System.err.println("Erro ao inserir exercício: " + e.getMessage());
        }

        return generatedId;
    }

    public Exercicio get(int id) {
        Exercicio exercicio = null;
        String sql = "SELECT * FROM exercicio WHERE id_exercicio = ?";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setInt(1, id);

            ResultSet rs = pst.executeQuery();

            if (rs.next()) {
                exercicio = new Exercicio(
                        rs.getInt("id_exercicio"),
                        rs.getString("nome"),
                        rs.getString("musculo"),
                        rs.getString("execucao"),
                        rs.getString("equipamento")
                        );
            }
        } catch (SQLException e) {
            System.err.println("Erro ao procurar exercício: " + e.getMessage());
        }

        return exercicio;
    }

    // caramba eu tinha esquecido de colocar o WHERE aq, quase q ia dar update em tudo
    public boolean update(Exercicio exercicio) {
        boolean status = false;
        String sql = "UPDATE exercicio SET nome = ?, musculo = ?, execucao = ?, equipamento = ? WHERE id_exercicio = ?";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            // Definindo os valores dos parâmetros
            pst.setString(1, exercicio.getNome());
            pst.setString(2, exercicio.getMusculo());
            pst.setString(3, exercicio.getExecucao());
            pst.setString(4, exercicio.getEquipamento());
            pst.setInt(5, exercicio.getId());

            // Executando a atualização
	        int rowsAffected = pst.executeUpdate();
	        status = (rowsAffected > 0); // Se pelo menos uma linha foi afetada, a atualização foi bem-sucedida
        } catch (SQLException e) {
            System.err.println("Erro ao atualizar exercício: " + e.getMessage());
        }

        return status;
    }

    public boolean remove(int id) {
        boolean status = false;
        String sql = "DELETE FROM exercicio WHERE id_exercicio = ?";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            // Definindo o valor do parâmetro
            pst.setInt(1, id);

            // Executando a exclusão
	        int rowsAffected = pst.executeUpdate();
	        status = (rowsAffected > 0); // Se pelo menos uma linha foi afetada, a exclusão foi bem-sucedida
        } catch (SQLException e) {
            System.err.println("Erro ao remover exercício: " + e.getMessage());
        }

        return status;
    }

    public List<Exercicio> listar() {
        List<Exercicio> exercicios = new ArrayList<>();
        String sql = "SELECT * FROM exercicio";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            ResultSet rs = pst.executeQuery();
            while(rs.next()) {
                Exercicio e = new Exercicio(
                    rs.getInt("id_exercicio"),
                    rs.getString("nome"),
                    rs.getString("musculo"),
                    rs.getString("execucao"),
                    rs.getString("equipamento")
                );
                exercicios.add(e);
            }
        } catch (SQLException e) {
            System.err.println("Erro ao tentar buscar exercícios: " + e.getMessage());
        }
        return exercicios;
    }

    /*
     * Método pra buscar ids dos exercícios escolhidos pelo form de checkbox
     */
    public List<Exercicio> listarPorIds(List<Integer> ids) {
        if (ids == null || ids.isEmpty()) {
            return new ArrayList<>(); // Retorna uma lista vazia se não houver ids
        }
    
        List<Exercicio> exerciciosSelecionados = new ArrayList<>();

        String sql = "SELECT * FROM exercicio WHERE id = ANY (?)";
        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            // Cria um array SQL com os ids selecionados
            Array sqlArray = conexao.createArrayOf("INTEGER", ids.toArray());
            // Troca o ? na query SQL acima pelos ids do array
            pst.setArray(1, sqlArray);
            try (ResultSet rs = pst.executeQuery()) {
                while (rs.next()) {
                    Exercicio exercicio = new Exercicio(
                        rs.getInt("id_exercicio"),
                        rs.getString("nome"),
                        rs.getString("musculo"),
                        rs.getString("execucao"),
                        rs.getString("equipamento")
                    );
                    exerciciosSelecionados.add(exercicio);
                }
            }
        } catch (SQLException e) {
            System.err.println("Erro ao tentar buscar os exercícios: " + e.getMessage());
        }
        return exerciciosSelecionados;
    }
}