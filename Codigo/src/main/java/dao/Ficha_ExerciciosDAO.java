package dao;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import model.Ficha_Exercicios;

public class Ficha_ExerciciosDAO extends DAO {
    
    public Ficha_ExerciciosDAO() {
        super();
        conectar();
    }

    @Override
    public void close() {
        super.close();
    }

    public int insert(Ficha_Exercicios ficha_exercicios) {
        int generatedId = -1;
        String sql = "INSERT INTO ficha_exercicios (id_ficha, id_exercicio, diadasemana, sets, reps, observacoes) VALUES (?, ?, ?, ?, ?, ?)";

        try (PreparedStatement pst = conexao.prepareStatement(sql, PreparedStatement.RETURN_GENERATED_KEYS)) {
            // Definindo os valores dos parâmetros
            pst.setInt(1, ficha_exercicios.getIdFicha());
            pst.setInt(2, ficha_exercicios.getIdExercicio());
            pst.setString(3, ficha_exercicios.getDiaSemana());
            pst.setInt(4, ficha_exercicios.getSeries());
            pst.setInt(5, ficha_exercicios.getRepeticoes());
            pst.setString(6, ficha_exercicios.getObservacoes());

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
            System.err.println("Erro ao inserir ficha_exercicios: " + e.getMessage());
        }
        return generatedId;
    }

    public Ficha_Exercicios get(int id) {
        Ficha_Exercicios ficha_exercicios = null;
        String sql = "SELECT * FROM ficha_exercicios WHERE id_ficha = ?";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setInt(1, id);

            ResultSet rs = pst.executeQuery();

            if (rs.next()) {
                ficha_exercicios = new Ficha_Exercicios(
                        rs.getInt("id_ficha"),
                        rs.getInt("id_exercicio"),
                        rs.getString("dia_semana"),
                        rs.getInt("sets"),
                        rs.getInt("reps"),
                        rs.getString("observacoes")
                );
            }
        } catch (SQLException e) {
            System.err.println("Erro ao buscar ficha_exercicios: " + e.getMessage());
        }
        return ficha_exercicios;
    }

    public boolean update(Ficha_Exercicios ficha_exercicios) {
        String sql = "UPDATE ficha_exercicios SET id_exercicio = ?, diadasemana = ?, sets = ?, reps = ?, observacoes = ? WHERE id_ficha = ?";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setInt(1, ficha_exercicios.getIdExercicio());
            pst.setString(2, ficha_exercicios.getDiaSemana());
            pst.setInt(3, ficha_exercicios.getSeries());
            pst.setInt(4, ficha_exercicios.getRepeticoes());
            pst.setString(5, ficha_exercicios.getObservacoes());
            pst.setInt(6, ficha_exercicios.getIdFicha());

            int rowsAffected = pst.executeUpdate();
            return rowsAffected > 0;
        } catch (SQLException e) {
            System.err.println("Erro ao atualizar ficha_exercicios: " + e.getMessage());
            return false;
        }
    }

    public boolean delete(int idFicha, int idExercicio) {
        String sql = "DELETE FROM ficha_exercicios WHERE id_ficha = ? AND id_exercicio = ?";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setInt(1, idFicha);
            pst.setInt(2, idExercicio);

            int rowsAffected = pst.executeUpdate();
            return rowsAffected > 0;
        } catch (SQLException e) {
            System.err.println("Erro ao deletar ficha_exercicios: " + e.getMessage());
            return false;
        }
    }

    public List<Ficha_Exercicios> getAll() {
        List<Ficha_Exercicios> ficha_exercicios = new ArrayList<>();
        String sql = "SELECT * FROM ficha_exercicios";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            ResultSet rs = pst.executeQuery();

            while (rs.next()) {
                Ficha_Exercicios f = new Ficha_Exercicios(
                        rs.getInt("id_ficha"),
                        rs.getInt("id_exercicio"),
                        rs.getString("diadasemana"),
                        rs.getInt("sets"),
                        rs.getInt("reps"),
                        rs.getString("observacoes")
                );
                ficha_exercicios.add(f);
            }
        } catch (SQLException e) {
            System.err.println("Erro ao buscar ficha_exercicios: " + e.getMessage());
        }
        return ficha_exercicios;
    }

    public List<Ficha_Exercicios> getByFichaId(int idFicha) {
        List<Ficha_Exercicios> ficha_exercicios = new ArrayList<>();
        String sql = "SELECT * FROM ficha_exercicios WHERE id_ficha = ?";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setInt(1, idFicha);
            ResultSet rs = pst.executeQuery();

            while (rs.next()) {
                Ficha_Exercicios f = new Ficha_Exercicios(
                        rs.getInt("id_ficha"),
                        rs.getInt("id_exercicio"),
                        rs.getString("diadasemana"),
                        rs.getInt("sets"),
                        rs.getInt("reps"),
                        rs.getString("observacoes")
                );
                ficha_exercicios.add(f);
            }
        } catch (SQLException e) {
            System.err.println("Erro ao buscar ficha_exercicios por id_ficha: " + e.getMessage());
        }
        return ficha_exercicios;
    }
}
