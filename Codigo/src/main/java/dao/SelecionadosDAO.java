package dao;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import model.Selecionados;

public class SelecionadosDAO extends DAO {
	public SelecionadosDAO() {
		super();
		conectar();
	}
	@Override
    public void close() {
        super.close();
    }
    public int insert(Selecionados selecao){
		int generatedId = -1;
        String sql = "INSERT INTO Selecionados (id_usuario, id_ficha, id_dieta) VALUES (?, ?, ?)";
        try (PreparedStatement pst = conexao.prepareStatement(sql,  PreparedStatement.RETURN_GENERATED_KEYS)) {
            // Definindo os valores dos parâmetros
            pst.setInt(1, selecao.getIdUsuario());
            if (selecao.getIdFicha() == -1) {
                pst.setNull(2, java.sql.Types.INTEGER);
            } else {
                pst.setInt(2, selecao.getIdFicha());
            }
            if (selecao.getIdDieta() == -1) {
                pst.setNull(3, java.sql.Types.INTEGER);
            } else {
                pst.setInt(3, selecao.getIdDieta());
            }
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
            System.err.println("Erro ao inserir selecionados: " + e.getMessage());
        }
        return generatedId;
    }
    public boolean update(Selecionados selecao){
	    boolean status = false;
	    String sql = "UPDATE Selecionados SET id_ficha = ?, id_dieta = ? WHERE id_usuario = ?";

	    try (PreparedStatement pst = conexao.prepareStatement(sql)) {
	        // Definindo os valores dos parâmetros
            if (selecao.getIdFicha() == -1 || selecao.getIdFicha() == 0) {
                pst.setNull(1, java.sql.Types.INTEGER);
            } else {
                pst.setInt(1, selecao.getIdFicha());
            }
            if (selecao.getIdDieta() == -1 || selecao.getIdDieta() == 0) {
                pst.setNull(2, java.sql.Types.INTEGER);
            } else {
                pst.setInt(2, selecao.getIdDieta());
            }
	        pst.setInt(3, selecao.getIdUsuario()); 

	        // Executando a atualização
	        int rowsAffected = pst.executeUpdate();
	        status = (rowsAffected > 0); // Se pelo menos uma linha foi afetada, a atualização foi bem-sucedida
	    } catch (SQLException e) {
	        System.err.println("Erro ao atualizar selecionados: " + e.getMessage());
	    }

	    return status;
    }   
    public Selecionados get(int id){
		Selecionados selecao = null;
		String sql = "SELECT * FROM Selecionados WHERE id_usuario = ?";
		
		try (PreparedStatement pst = conexao.prepareStatement(sql)) {
			pst.setInt(1, id);
			ResultSet rs = pst.executeQuery();
			if (rs.next()) {
				selecao = new Selecionados(
						rs.getInt("id_usuario"),
						rs.getInt("id_ficha"),
                        rs.getInt("id_dieta")
						);
			}
		} catch (SQLException e) {
			System.err.println("Erro ao procurar selecionados: " + e.getMessage()); 
		}
		return selecao;
    }
    public boolean remove(int id){
	    boolean status = false;
	    String sql = "DELETE FROM Selecionados WHERE id_usuario = ?";
	    try (PreparedStatement pst = conexao.prepareStatement(sql)) {
	        pst.setInt(1, id);
	        int rowsAffected = pst.executeUpdate();
	        status = (rowsAffected > 0);
	    } catch (SQLException e) {
	        System.err.println("Erro ao remover selecionados: " + e.getMessage());
	    }
	    return status;
    }
}
