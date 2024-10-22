package dao;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import model.Alimento;
import model.Dieta;

public class DietaAlimentoDAO extends DAO {
	public DietaAlimentoDAO() {
		super();
		conectar();
	}
	@Override
    public void close() {
        super.close();
    }
	public boolean insert(int idDieta, int idAlimento, double quantidade) {
		boolean status = false;
		String sql = "INSERT INTO dietas_alimentos (id_dieta, id_alimento, quantidade) VALUES (?, ?, ?)";
		try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setInt(1, idDieta);
            pst.setInt(2, idAlimento);
            pst.setDouble(3, quantidade);
            int rowsAffected = pst.executeUpdate();
            if (rowsAffected > 0) {
            	status = true;
            }
		} catch (SQLException e) {
			e.printStackTrace();
		}
		return status;
	}
	public boolean update(int idDieta, int idAlimento, double quantidade) {
	    boolean status = false;
	    String sql = "UPDATE dietas_alimentos SET quantidade = ? WHERE id_dieta = ? AND id_alimento = ?";
	    try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setDouble(1, quantidade);
            pst.setInt(2, idDieta);
            pst.setInt(3, idAlimento);
	        int rowsAffected = pst.executeUpdate();
	        if (rowsAffected > 0) {
	            status = true;
	        }
	    } catch (SQLException e) {
	        e.printStackTrace();
	    }
	    return status;
	}
	public boolean remove(int idDieta, int idAlimento	) {
		boolean status = false;
		String sql = "DELETE FROM dietas_alimento WHERE id_dieta = ? AND id_alimento = ?";
		try (PreparedStatement pst = conexao.prepareStatement(sql)) {
			pst.setInt(1, idDieta);
			pst.setInt(2, idAlimento);
			int rowsAffected = pst.executeUpdate();
			if (rowsAffected > 0) {
				status = true;
			}
		} catch (SQLException e) {
			e.printStackTrace();
		}
		return status;
	}
    public List<Alimento> listar(int idDieta) {
        List<Alimento> alimentos = new ArrayList<>();
        String sql = "SELECT a.id, a.nome, da.quantidade FROM alimentos a " +
                     "JOIN dietas_alimentos da ON a.id = da.id_alimento " +
                     "WHERE da.id_dieta = ?";
        
        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setInt(1, idDieta);
            ResultSet rs = pst.executeQuery();
            
            while (rs.next()) {
                Alimento alimento = new Alimento();
                alimento.setId(rs.getInt("id"));
                alimento.setNome(rs.getString("nome"));
                alimento.setQuantidade(rs.getDouble("quantidade")); // Adicione um método setQuantidade na classe Alimento
                alimentos.add(alimento);
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }        
        return alimentos;
    }
}
