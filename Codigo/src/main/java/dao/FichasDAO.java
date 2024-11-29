package dao;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import model.Fichas;

public class FichasDAO extends DAO{
    
    public FichasDAO() {
        super();
        conectar();
    }

    @Override
    public void close() {
        super.close();
    }

    public int insert(Fichas ficha) {
        int generatedId = -1;
        String sql = "INSERT INTO fichas (id_usuario, id_criador, nome) VALUES (?, ?, ?)";

        try (PreparedStatement pst = conexao.prepareStatement(sql,  PreparedStatement.RETURN_GENERATED_KEYS)) {
            // Definindo os valores dos parâmetros
            pst.setInt(1, ficha.getIdUsuario());
            pst.setInt(2, ficha.getIdCriador());
            pst.setString(3, ficha.getNome());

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
            System.err.println("Erro ao inserir ficha: " + e.getMessage());
        }
        return generatedId;
    }

    public Fichas get(int id) {
        Fichas ficha = null;
        String sql = "SELECT * FROM fichas WHERE id_ficha = ?";
        
        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setInt(1, id);
            
            ResultSet rs = pst.executeQuery();
            
            if (rs.next()) {
                ficha = new Fichas(
                    rs.getInt("id_usuario"),
                    rs.getInt("id_criador"), 
                    rs.getInt("id_ficha"), 
                    rs.getString("nome")
                    );
            }
        } catch (SQLException e) {
            System.err.println("Erro ao buscar ficha: " + e.getMessage());
        }
        
        return ficha;
    }

    public Fichas getByCreatorId(int id_criador, int id_usuario) {
        Fichas ficha = null;
        String sql = "SELECT * FROM fichas WHERE id_criador = ? AND id_usuario = ?";
        
        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setInt(1, id_criador);
            pst.setInt(2, id_usuario);
            
            ResultSet rs = pst.executeQuery();
            
            if (rs.next()) {
                ficha = new Fichas(
                    rs.getInt("id_usuario"),
                    rs.getInt("id_criador"), 
                    rs.getInt("id_ficha"), 
                    rs.getString("nome")
                    );
            }
        } catch (SQLException e) {
            System.err.println("Erro ao buscar ficha: " + e.getMessage());
        }
        
        return ficha;
    }

    public List<Fichas> getAllById(int id) {
        List<Fichas> fichas = new ArrayList<>();
        String sql = "SELECT * FROM fichas WHERE id_usuario = ?";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setInt(1, id);
            ResultSet rs = pst.executeQuery();

            while (rs.next()) {
                Fichas ficha = new Fichas(
                    rs.getInt("id_usuario"), 
                    rs.getInt("id_criador"),
                    rs.getInt("id_ficha"), 
                    rs.getString("nome")
                    );
                fichas.add(ficha);
            }
        } catch (SQLException e) {
            System.err.println("Erro ao buscar todas as fichas: " + e.getMessage());
        }

        return fichas;
    }

    public boolean update(Fichas ficha) {
        boolean status = false;
        String sql = "UPDATE fichas SET nome = ? WHERE id_ficha = ?";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setString(1, ficha.getNome());
            pst.setInt(2, ficha.getIdFicha());

            int rowsAffected = pst.executeUpdate();
	        status = (rowsAffected > 0);
        } catch (SQLException e) {
            System.err.println("Erro ao atualizar ficha: " + e.getMessage());
        }

        return status;
    }

    public boolean updateNome(int id_ficha, String nome) {
        String sql = "UPDATE fichas SET nome = ? WHERE id_ficha = ?";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setString(1, nome);
            pst.setInt(2, id_ficha);

            int rowsAffected = pst.executeUpdate();
            return rowsAffected > 0;
        } catch (SQLException e) {
            System.err.println("Erro ao atualizar ficha: " + e.getMessage());
            return false;
        }
    }

    public boolean delete(int id) {
        boolean status = false;
        try {
            String sqlExercicios = "DELETE FROM ficha_exercicios WHERE id_ficha = ?";
            String sqlFichas = "DELETE from fichas WHERE id_ficha = ?";
            PreparedStatement pstEx = conexao.prepareStatement(sqlExercicios);
            PreparedStatement pstFichas = conexao.prepareStatement(sqlFichas);
            pstEx.setInt(1, id);
            pstFichas.setInt(1, id);
            pstEx.executeUpdate();
            pstFichas.executeUpdate();
            status = true;
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return status;
    }

    public List<Fichas> getAll() {
        List<Fichas> fichas = new ArrayList<>();
        String sql = "SELECT * FROM fichas";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            ResultSet rs = pst.executeQuery();

            while (rs.next()) {
                Fichas ficha = new Fichas(
                    rs.getInt("id_usuario"),
                    rs.getInt("id_criador"), 
                    rs.getInt("id_ficha"), 
                    rs.getString("nome")
                    );
                fichas.add(ficha);
            }
        } catch (SQLException e) {
            System.err.println("Erro ao buscar todas as fichas: " + e.getMessage());
        }

        return fichas;
    }
}