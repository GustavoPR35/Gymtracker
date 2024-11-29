package dao;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

import model.Alimento;

public class AlimentoDAO extends DAO {
	public AlimentoDAO() {
		super();
		conectar();
	}
	@Override
    public void close() {
        super.close();
    }
	private void realinharSequencia() throws SQLException {
        // Primeiro, obtém o maior ID atual da tabela
        String sqlMaxId = "SELECT MAX(id) AS maior_id FROM alimentos";
        try (Statement stmt = conexao.createStatement(); ResultSet rs = stmt.executeQuery(sqlMaxId)) {
            if (rs.next()) {
                int maiorId = rs.getInt("maior_id");

                // Realinha a sequência para garantir que o próximo ID seja maior que o maior ID atual
                String sqlAlterSequence = "ALTER SEQUENCE alimentos_id_seq RESTART WITH " + (maiorId + 1);
                try (Statement stmtAlter = conexao.createStatement()) {
                    stmtAlter.execute(sqlAlterSequence);
                }
            }
        }
    }
	public int insert(Alimento alimento) {
		int generatedId = -1;
        String sql = "INSERT INTO alimentos (nome, calorias, carboidratos, proteinas, gordura) VALUES (?, ?, ?, ?, ?)";
        try (PreparedStatement pst = conexao.prepareStatement(sql,  PreparedStatement.RETURN_GENERATED_KEYS)) {
            pst.setString(1, alimento.getNome());
            pst.setInt(2, alimento.getCalorias());
            pst.setDouble(3, alimento.getCarboidratos());
            pst.setDouble(4, alimento.getProteinas());
            pst.setDouble(5, alimento.getGordura());
			realinharSequencia();
            // Executando a inserção
            int rowsAffected = pst.executeUpdate();
            if (rowsAffected > 0) {
                try (ResultSet generatedKeys = pst.getGeneratedKeys()) {
                    if (generatedKeys.next()) {
                        generatedId = generatedKeys.getInt(1); // Obtém o ID gerado
						alimento.setId(generatedId);
                        return generatedId;
                    }
                }
            }
        } catch (SQLException e) {
            System.err.println("Erro ao inserir alimento: " + e.getMessage());
        }
        return generatedId;
	}
        @SuppressWarnings("CallToPrintStackTrace")
	public boolean update(Alimento alimento) {
	    boolean status = false;
	    String sql = "UPDATE alimentos SET nome = ?, calorias = ?, carboidratos = ?, proteinas = ?, gordura = ? WHERE id = ?";
	    try (PreparedStatement pst = conexao.prepareStatement(sql)) {
	        pst.setString(1, alimento.getNome());
	        pst.setInt(2, alimento.getCalorias());
	        pst.setDouble(3, alimento.getCarboidratos());
	        pst.setDouble(4, alimento.getProteinas());
	        pst.setDouble(5, alimento.getGordura());
	        pst.setInt(6, alimento.getId());
	        int rowsAffected = pst.executeUpdate();
	        if (rowsAffected > 0) {
	            status = true;
	        }
	    } catch (SQLException e) {
	        e.printStackTrace();
	    }
	    return status;
	}
        @SuppressWarnings("CallToPrintStackTrace")
	public boolean remove(int id) {
		boolean status = false;
		String sql = "DELETE FROM alimentos WHERE id = ?";
		try (PreparedStatement pst = conexao.prepareStatement(sql)) {
			pst.setInt(1, id);
			int rowsAffected = pst.executeUpdate();
			if (rowsAffected > 0) {
				status = true;
			}
		} catch (SQLException e) {
			e.printStackTrace();
		}
		return status;
	}
	public Alimento get(int id) {
		Alimento alimento = null;
		String sql = "SELECT * FROM alimentos WHERE id = ?";
		
		try (PreparedStatement pst = conexao.prepareStatement(sql)) {
			pst.setInt(1, id);
			
			ResultSet rs = pst.executeQuery();
			
			if (rs.next()) {
				alimento = new Alimento(
						rs.getInt("id"),
						rs.getString("nome"),
						rs.getInt("calorias"),
						rs.getDouble("carboidratos"),
						rs.getDouble("proteinas"),
						rs.getDouble("gordura")
						);
			}
		} catch (SQLException e) {
			System.err.println("Erro ao procurar alimento: " + e.getMessage()); 
		}
		
		return alimento;
	}
	public List<Alimento> listar() {
	    List<Alimento> alimentos = new ArrayList<>();
	    String sql = "SELECT * FROM alimentos ORDER BY nome ASC";

	    try (PreparedStatement pst = conexao.prepareStatement(sql)) {
	        ResultSet rs = pst.executeQuery();
	        while (rs.next()) {
	            Alimento alimento = new Alimento(
	                rs.getInt("id"),
	                rs.getString("nome"),
	                rs.getInt("calorias"),
	                rs.getDouble("carboidratos"),
	                rs.getDouble("proteinas"),
	                rs.getDouble("gordura")
	            );
	            if (Double.isNaN(alimento.getCarboidratos())) {
	                alimento.setCarboidratos(0.0);
	            }
	            if (Double.isNaN(alimento.getProteinas())) {
	                alimento.setProteinas(0.0);
	            }
	            if (Double.isNaN(alimento.getGordura())) {
	                alimento.setGordura(0.0);
	            }
	            alimentos.add(alimento);
	        }
	    } catch (SQLException e) {
	        System.err.println("Erro ao buscar alimentos: " + e.getMessage());
	    }
	    return alimentos;
	}
}
