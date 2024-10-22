package dao;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
<<<<<<< HEAD
import java.util.ArrayList;
import java.util.List;
=======
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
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
        String sql = "INSERT INTO dieta (nome, id_usuario, calorias_total, carbo_total, proteina_total, gordura_total) VALUES (?, ?, ?, ?, ?, ?)";

        try (PreparedStatement pst = conexao.prepareStatement(sql,  PreparedStatement.RETURN_GENERATED_KEYS)) {
        	pst.setString(1, dieta.getNome());
            pst.setInt(2, dieta.getIdUsuario());
            pst.setInt(3, dieta.getCaloriasTotal());
            pst.setDouble(4, dieta.getCarboTotal());
            pst.setDouble(5, dieta.getProteinaTotal());
            pst.setDouble(6, dieta.getGorduraTotal());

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
<<<<<<< HEAD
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
	        pst.setInt(6, dieta.getId());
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
=======
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
	public Dieta get(int id) {
		Dieta dieta = null;
		String sql = "SELECT * FROM dieta WHERE id = ?";
		
		try (PreparedStatement pst = conexao.prepareStatement(sql)) {
			pst.setInt(1, id);
			
			ResultSet rs = pst.executeQuery();
			
			if (rs.next()) {
				dieta = new Dieta(
						rs.getInt("id"),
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
<<<<<<< HEAD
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
=======
		
		return dieta;
	}
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
}
