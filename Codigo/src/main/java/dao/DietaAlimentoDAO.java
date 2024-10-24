package dao;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import model.AlimentoDieta;

public class DietaAlimentoDAO extends DAO {
	public DietaAlimentoDAO() {
		super();
		conectar();
	}
	@Override
    public void close() {
        super.close();
    }
	public void atualizarMacros(int idDieta) {
		String sql = "SELECT SUM(a.calorias * da.quantidade / 100) AS total_calorias, SUM(a.carboidratos * da.quantidade / 100) AS total_carboidratos, SUM(a.proteinas * da.quantidade / 100) AS total_proteinas, SUM(a.gordura * da.quantidade / 100) AS total_gordura FROM alimentos a JOIN dietas_alimentos da ON a.id = da.id_alimento WHERE da.id_dieta = ?";
		try (PreparedStatement pst = conexao.prepareStatement(sql)) {
			pst.setInt(1, idDieta);
			ResultSet rs = pst.executeQuery();
			
			if (rs.next()) {
				double totalCalorias = rs.getDouble("total_calorias");
				double totalCarboidratos = rs.getDouble("total_carboidratos");
				double totalProteinas = rs.getDouble("total_proteinas");
				double totalGordura = rs.getDouble("total_gordura");
	
				String updateSql = "UPDATE dieta SET calorias_total = ?, carbo_total = ?, proteina_total = ?, gordura_total = ? WHERE id = ?";
				try (PreparedStatement updatePst = conexao.prepareStatement(updateSql)) {
					updatePst.setDouble(1, totalCalorias);
					updatePst.setDouble(2, totalCarboidratos);
					updatePst.setDouble(3, totalProteinas);
					updatePst.setDouble(4, totalGordura);
					updatePst.setInt(5, idDieta);
					updatePst.executeUpdate();
				}
			}
		} catch (SQLException e) {
			e.printStackTrace();
		}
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
	public boolean update(int id, double quantidade) {
	    boolean status = false;
	    String sql = "UPDATE dietas_alimentos SET quantidade = ? WHERE id = ?";
	    try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setDouble(1, quantidade);
            pst.setInt(2, id);
	        int rowsAffected = pst.executeUpdate();
	        if (rowsAffected > 0) {
	            status = true;
	        }
	    } catch (SQLException e) {
	        e.printStackTrace();
	    }
	    return status;
	}
	public boolean remove(int id) {
		boolean status = false;
		String sql = "DELETE FROM dietas_alimentos WHERE id = ?";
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
	public boolean removeAll(int idDieta){
		boolean status = false;
		String sql = "DELETE FROM dietas_alimentos WHERE id_dieta = ?";
		try (PreparedStatement pst = conexao.prepareStatement(sql)) {
			pst.setInt(1, idDieta);
			int rowsAffected = pst.executeUpdate();
			if (rowsAffected > 0) {
				status = true;
			}
		} catch (SQLException e) {
			e.printStackTrace();
		}
		return status;
	}
    public List<AlimentoDieta> listar(int idDieta) {
        List<AlimentoDieta> alimentos = new ArrayList<>();
		String sql = "SELECT dietas_alimentos.id AS id_dieta_alimento, alimentos.id AS id_alimento, alimentos.nome, dietas_alimentos.quantidade FROM alimentos JOIN dietas_alimentos ON alimentos.id = dietas_alimentos.id_alimento WHERE dietas_alimentos.id_dieta = ?";        
		try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            pst.setInt(1, idDieta);
            ResultSet rs = pst.executeQuery();
            System.out.println(rs);
            while (rs.next()) {
                AlimentoDieta alimento = new AlimentoDieta();
                alimento.setId(rs.getInt("id_dieta_alimento"));
				alimento.setIdAlimento(rs.getInt("id_alimento"));
                alimento.setNome(rs.getString("nome"));
                alimento.setQuantidade(rs.getDouble("quantidade")); // Adicione um método setQuantidade na classe Alimento
                alimentos.add(alimento);
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }        
        return alimentos;
    }
	public int contarAlimentos(int dietaId){
		String sql = "SELECT COUNT(*) FROM dietas_alimentos WHERE id_dieta = ?";
		try (PreparedStatement pst = conexao.prepareStatement(sql)) {
			pst.setInt(1, dietaId);
			ResultSet rs = pst.executeQuery();
			if(rs.next()){
				return rs.getInt(1);
			}
		} catch (SQLException e){
			e.printStackTrace();
		}
		return 0;
	}
}
