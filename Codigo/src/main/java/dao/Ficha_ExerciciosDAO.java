package dao;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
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

    public boolean exists(int id_ficha, int id_exercicio, String diaSemana) throws SQLException {
        String sql = "SELECT COUNT(*) FROM ficha_exercicios WHERE id_ficha = ? AND id_exercicio = ? AND diaDaSemana = ?";
        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setInt(1, id_ficha);
            pst.setInt(2, id_exercicio);
            pst.setString(3, diaSemana);
            try (ResultSet rs = pst.executeQuery()) {
                if (rs.next()) {
                    return rs.getInt(1) > 0;
                }
            }
        } catch (SQLException e) {
            System.err.println("Erro ao verificar existência de ficha_exercicio: " + e.getMessage());
            throw e; // Lança a exceção para ser tratada no serviço
        }
        return false;
    }
    
    public int insert(Ficha_Exercicios ficha_exercicio) throws SQLException {
        String sql = "INSERT INTO ficha_exercicios (id_ficha, id_exercicio, diaDaSemana, reps, sets, peso, observacoes) VALUES (?, ?, ?, ?, ?, ?, ?)";
        try (PreparedStatement pst = conexao.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            pst.setInt(1, ficha_exercicio.getIdFicha());
            pst.setInt(2, ficha_exercicio.getIdExercicio());
            pst.setString(3, ficha_exercicio.getDiaSemana());
            pst.setInt(4, ficha_exercicio.getRepeticoes());
            pst.setInt(5, ficha_exercicio.getSeries());
            pst.setDouble(6, ficha_exercicio.getPeso());
            pst.setString(7, ficha_exercicio.getObservacoes());

            int affectedRows = pst.executeUpdate();
    
            if (affectedRows > 0) {
                try (ResultSet generatedKeys = pst.getGeneratedKeys()) {
                    if (generatedKeys.next()) {
                        return generatedKeys.getInt(1);
                    }
                }
            }
            return -1; // Retorna -1 se não houver linhas afetadas
        } catch (SQLException e) {
            System.err.println("Erro ao inserir ficha_exercicio: " + e.getMessage());
            throw e; // Lança a exceção para ser tratada no serviço
        }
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
                        rs.getDouble("peso"),
                        rs.getString("observacoes")
                );
            }
        } catch (SQLException e) {
            System.err.println("Erro ao buscar ficha_exercicios: " + e.getMessage());
        }
        return ficha_exercicios;
    }

    public boolean update(Ficha_Exercicios ficha_exercicios) {
        String sql = "UPDATE ficha_exercicios SET id_exercicio = ?, diadasemana = ?, sets = ?, reps = ?, peso = ?, observacoes = ? WHERE id_ficha = ?";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setInt(1, ficha_exercicios.getIdExercicio());
            pst.setString(2, ficha_exercicios.getDiaSemana());
            pst.setInt(3, ficha_exercicios.getSeries());
            pst.setInt(4, ficha_exercicios.getRepeticoes());
            pst.setDouble(5, ficha_exercicios.getPeso());
            pst.setString(6, ficha_exercicios.getObservacoes());
            pst.setInt(7, ficha_exercicios.getIdFicha());

            int rowsAffected = pst.executeUpdate();
            return rowsAffected > 0;
        } catch (SQLException e) {
            System.err.println("Erro ao atualizar ficha_exercicios: " + e.getMessage());
            return false;
        }
    }

    /* UPDATE DO CARAMBA pra editar as informações no CadastroExercicio */
    public boolean update(int idFicha, int idExercicio, String diaSemana, int reps, int sets, double peso, String observacoes) {
        String sql = "UPDATE ficha_exercicios SET reps = ?, sets = ?, peso = ?, observacoes = ? WHERE id_ficha = ? AND id_exercicio = ? AND diadasemana = ?";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setInt(1, reps);
            pst.setInt(2, sets);
            pst.setDouble(3, peso);
            pst.setString(4, observacoes);
            pst.setInt(5, idFicha);
            pst.setInt(6, idExercicio);
            pst.setString(7, diaSemana);

            int rowsAffected = pst.executeUpdate();
            return rowsAffected > 0;
        } catch (SQLException e) {
            System.err.println("Erro ao atualizar ficha_exercicios: " + e.getMessage());
            return false;
        }
    }

    public boolean delete(int idFicha, int idExercicio, String diaSemana) {
        String sql = "DELETE FROM ficha_exercicios WHERE id_ficha = ? AND id_exercicio = ? AND diadasemana = ?";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setInt(1, idFicha);
            pst.setInt(2, idExercicio);
            pst.setString(3, diaSemana);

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
                        rs.getDouble("peso"),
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
                        rs.getDouble("peso"),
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
