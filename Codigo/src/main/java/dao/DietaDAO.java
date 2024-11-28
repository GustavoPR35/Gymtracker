package dao;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import model.Dieta;


public class DietaDAO extends DAO {
	public DietaDAO() {
		super();
		conectar();
	}
	@Override
    public void close() {
        super.close();
    }
	public int insert(Dieta dieta) {
		int generatedId = -1;
        String sql = "INSERT INTO dieta (nome, id_usuario, calorias_total, carbo_total, proteina_total, gordura_total, id_criador) VALUES (?, ?, ?, ?, ?, ?, ?)";

        try (PreparedStatement pst = conexao.prepareStatement(sql,  PreparedStatement.RETURN_GENERATED_KEYS)) {
        	pst.setString(1, dieta.getNome());
            pst.setInt(2, dieta.getIdUsuario());
            pst.setInt(3, dieta.getCaloriasTotal());
            pst.setDouble(4, dieta.getCarboTotal());
            pst.setDouble(5, dieta.getProteinaTotal());
            pst.setDouble(6, dieta.getGorduraTotal());
			pst.setInt(7, dieta.getIdCriador());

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
            System.err.println("Erro ao inserir dieta: " + e.getMessage());
        }
        return generatedId;
	}
	public boolean update(Dieta dieta) {
	    boolean status = false;
	    String sql = "UPDATE dieta SET nome = ?, id_usuario = ?, calorias_total = ?, carbo_total = ?, proteina_total = ?, gordura_total = ? WHERE id = ?";
	    try (PreparedStatement pst = conexao.prepareStatement(sql)) {
	        pst.setString(1, dieta.getNome());
	        pst.setInt(2, dieta.getIdUsuario());
	        pst.setInt(3, dieta.getCaloriasTotal());
	        pst.setDouble(4, dieta.getCarboTotal());
	        pst.setDouble(5, dieta.getProteinaTotal());
	        pst.setDouble(6, dieta.getGorduraTotal());
	        pst.setInt(7, dieta.getId());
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
		String sql = "DELETE FROM dieta WHERE id = ?";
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
	public Dieta get(int id) {
		Dieta dieta = null;
		String sql = "SELECT * FROM dieta WHERE id = ?";
		
		try (PreparedStatement pst = conexao.prepareStatement(sql)) {
			pst.setInt(1, id);
			
			ResultSet rs = pst.executeQuery();
			
			if (rs.next()) {
				dieta = new Dieta(
						rs.getInt("id"),
						rs.getInt("id_criador"),
						rs.getString("nome"),
						rs.getInt("id_usuario"),
						rs.getInt("calorias_total"),
						rs.getDouble("carbo_total"),
						rs.getDouble("proteina_total"),
						rs.getDouble("gordura_total")
						);
			}
		} catch (SQLException e) {
			System.err.println("Erro ao procurar alimento: " + e.getMessage()); 
		}
		return dieta;
	}
	public Dieta getByCreatorId(int id_criador, int id_usuario) {
		Dieta dieta = null;
		String sql = "SELECT * FROM dieta WHERE id_criador = ? AND id_usuario = ?";
		
		try (PreparedStatement pst = conexao.prepareStatement(sql)) {
			pst.setInt(1, id_criador);
			pst.setInt(2, id_usuario);
			
			ResultSet rs = pst.executeQuery();
			
			if (rs.next()) {
				dieta = new Dieta(
						rs.getInt("id"),
						rs.getInt("id_criador"),
						rs.getString("nome"),
						rs.getInt("id_usuario"),
						rs.getInt("calorias_total"),
						rs.getDouble("carbo_total"),
						rs.getDouble("proteina_total"),
						rs.getDouble("gordura_total")
						);
			}
		} catch (SQLException e) {
			System.err.println("Erro ao procurar alimento: " + e.getMessage()); 
		}
		return dieta;
	}
	public List<Dieta> getDietasByUsuario(int id_usuario) {
		List<Dieta> dietas = new ArrayList<>();
		String sql = "SELECT * FROM dieta WHERE id_usuario = ?";
	    try (PreparedStatement pst = conexao.prepareStatement(sql)) {
	    	pst.setInt(1, id_usuario);
	        ResultSet rs = pst.executeQuery();
	        while (rs.next()) {
	            Dieta dieta = new Dieta(
	                rs.getInt("id"),
					rs.getInt("id_criador"),
	                rs.getString("nome"),
	                rs.getInt("id_usuario"),
	                rs.getInt("calorias_total"),
	                rs.getDouble("carbo_total"),
	                rs.getDouble("proteina_total"),
	                rs.getDouble("gordura_total")
	            );
	            dietas.add(dieta);
	        }
	    } catch (SQLException e) {
	        System.err.println("Erro ao buscar alimentos: " + e.getMessage());
	    }
	    return dietas;
	}
	public List<Dieta> listar() {
	    List<Dieta> dietas = new ArrayList<>();
	    String sql = "SELECT * FROM dieta";

	    try (PreparedStatement pst = conexao.prepareStatement(sql)) {
	        ResultSet rs = pst.executeQuery();
	        while (rs.next()) {
	            Dieta dieta = new Dieta(
	                rs.getInt("id"),
					rs.getInt("id_criador"),
	                rs.getString("nome"),
	                rs.getInt("id_usuario"),
	                rs.getInt("calorias_total"),
	                rs.getDouble("carbo_total"),
	                rs.getDouble("proteina_total"),
	                rs.getDouble("gordura_total")
	            );
	            dietas.add(dieta);
	        }
	    } catch (SQLException e) {
	        System.err.println("Erro ao buscar alimentos: " + e.getMessage());
	    }
	    return dietas;
	}
	public Dieta atualizarMacros(int idDieta) {
		String sql = "SELECT ROUND(SUM(a.calorias * da.quantidade / 100)::numeric, 2) AS total_calorias, ROUND(SUM(a.carboidratos * da.quantidade / 100)::numeric, 2) AS total_carboidratos, ROUND(SUM(a.proteinas * da.quantidade / 100)::numeric, 2) AS total_proteinas, ROUND(SUM(a.gordura * da.quantidade / 100)::numeric, 2) AS total_gordura FROM alimentos a JOIN dietas_alimentos da ON a.id = da.id_alimento WHERE da.id_dieta = ?";
		Dieta dietaAtualizada = new Dieta();
	
		try (PreparedStatement pst = conexao.prepareStatement(sql)) {
			pst.setInt(1, idDieta);
			ResultSet rs = pst.executeQuery();
	
			if (rs.next()) {
				int totalCalorias = rs.getInt("total_calorias");
				double totalCarboidratos = rs.getDouble("total_carboidratos");
				double totalProteinas = rs.getDouble("total_proteinas");
				double totalGordura = rs.getDouble("total_gordura");
	
				String updateSql = "UPDATE dieta SET calorias_total = ?, carbo_total = ?, proteina_total = ?, gordura_total = ? WHERE id = ?";
				try (PreparedStatement updatePst = conexao.prepareStatement(updateSql)) {
					updatePst.setInt(1, totalCalorias);
					updatePst.setDouble(2, totalCarboidratos);
					updatePst.setDouble(3, totalProteinas);
					updatePst.setDouble(4, totalGordura);
					updatePst.setInt(5, idDieta);
					updatePst.executeUpdate();
				}
				dietaAtualizada.setId(idDieta);
				dietaAtualizada.setCaloriasTotal(totalCalorias);
				dietaAtualizada.setCarboTotal(totalCarboidratos);
				dietaAtualizada.setProteinaTotal(totalProteinas);
				dietaAtualizada.setGorduraTotal(totalGordura);
			}
		} catch (SQLException e) {
			e.printStackTrace();
		}
		return dietaAtualizada;
	}
	public boolean verifyOwner(int idUsuario, int idDieta){
		String sql = "SELECT COUNT(*) FROM dieta WHERE id = ? AND id_usuario = ?";
		boolean res = false;
		try (PreparedStatement pst = conexao.prepareStatement(sql)) {
			pst.setInt(1, idDieta);
			pst.setInt(2, idUsuario);
			ResultSet rs = pst.executeQuery();
			if(rs.next()){
				int count = rs.getInt(1);
				if (count > 0) {
					res = true;
				}
			}
		} catch (SQLException e) {
			e.printStackTrace();
		}
		return res;
	}
}
