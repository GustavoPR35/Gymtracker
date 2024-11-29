package dao;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import model.Profissional;


public class ProfissionalDAO extends DAO{
    public ProfissionalDAO(){
        super();
        conectar();
    }
    @Override
    public void close() {
        super.close();
    }
    public int insert(Profissional profissional) {
		int generatedId = -1;
        String sql = "INSERT INTO Profissionais (id, isPersonal, isNutricionista, crn) VALUES (?, ?, ?, ?)";
        try (PreparedStatement pst = conexao.prepareStatement(sql,  PreparedStatement.RETURN_GENERATED_KEYS)) {
            // Definindo os valores dos parâmetros
            pst.setInt(1, profissional.getId());
            pst.setBoolean(2, profissional.getIsPersonal());
            pst.setBoolean(3, profissional.getIsNutricionista());
            pst.setString(4, profissional.getCrn());

            // Executando a inserção
            int rowsAffected = pst.executeUpdate();
            if (rowsAffected > 0) {
                try (ResultSet generatedKeys = pst.getGeneratedKeys()) {
                    if (generatedKeys.next()) {
                        generatedId = profissional.getId(); // Obtém o ID gerado
                        return generatedId;
                    }
                }
            }
        } catch (SQLException e) {
            System.err.println("Erro ao inserir profissional: " + e.getMessage());
        }
        return generatedId;
	}
    public Profissional get(int id) {
        Profissional profissional = null;
        String sqlUsuario = "SELECT * FROM Usuario WHERE id_usuario = ?";
        String sqlProfissional = "SELECT * FROM Profissionais WHERE id = ?";
    
        try {
            // Primeiro, busque os dados do Usuario
            PreparedStatement pstUsuario = conexao.prepareStatement(sqlUsuario);
            pstUsuario.setInt(1, id);
            ResultSet rsUsuario = pstUsuario.executeQuery();
    
            if (rsUsuario.next()) {
                // Se o usuário for encontrado, busque os dados do Profissional
                PreparedStatement pstProfissional = conexao.prepareStatement(sqlProfissional);
                pstProfissional.setInt(1, id);
                ResultSet rsProfissional = pstProfissional.executeQuery();
    
                if (rsProfissional.next()) {
                    profissional = new Profissional(
                        rsUsuario.getInt("id_usuario"),
                        rsUsuario.getString("nome"),
                        rsUsuario.getString("email"),
                        rsUsuario.getDate("data_nascimento"),
                        rsUsuario.getDouble("altura"),
                        rsUsuario.getDouble("peso"),
                        rsUsuario.getString("foto_perfil"),
                        rsProfissional.getBoolean("isPersonal"),
                        rsProfissional.getBoolean("isNutricionista"),
                        rsProfissional.getString("crn")
                    );
                }
            }
        } catch (SQLException e) {
            System.err.println("Erro ao procurar profissional: " + e.getMessage());
        }
        return profissional;
	}
    public Profissional getPerm(int id) {
        Profissional profissional = null;
        String sqlProfissional = "SELECT * FROM Profissionais WHERE id = ?";
    
        try {
            PreparedStatement pstProfissional = conexao.prepareStatement(sqlProfissional);
            pstProfissional.setInt(1, id);
            ResultSet rsProfissional = pstProfissional.executeQuery();

            if (rsProfissional.next()) {
                profissional = new Profissional(
                    rsProfissional.getBoolean("isPersonal"),
                    rsProfissional.getBoolean("isNutricionista"),
                    rsProfissional.getString("crn")
                );
            }
        } catch (SQLException e) {
            System.err.println("Erro ao procurar profissional: " + e.getMessage());
        }
        return profissional;
	}
	public boolean update(Profissional profissional) {
	    boolean status = false;
	    String sql = "UPDATE Profissionais SET isPersonal = ?, isNutricionista = ?, crn = ? WHERE id = ?";

	    try (PreparedStatement pst = conexao.prepareStatement(sql)) {
	        // Definindo os valores dos parâmetros
	        pst.setBoolean(1, profissional.getIsPersonal());
            pst.setBoolean(2, profissional.getIsNutricionista());
	        pst.setString(3, profissional.getCrn());
	        pst.setInt(4, profissional.getId());
	        // Executando a atualização
	        int rowsAffected = pst.executeUpdate();
	        status = (rowsAffected > 0); // Se pelo menos uma linha foi afetada, a atualização foi bem-sucedida
	    } catch (SQLException e) {
	        System.err.println("Erro ao atualizar profissional: " + e.getMessage());
	    }
	    return status;
	}
    public boolean remove(int id) {
	    boolean status = false;
	    String sql = "DELETE FROM Profissionais WHERE id = ?";
	    try (PreparedStatement pst = conexao.prepareStatement(sql)) {
	        // Definindo o valor do parâmetro
	        pst.setInt(1, id);
	        // Executando a exclusão
	        int rowsAffected = pst.executeUpdate();
	        status = (rowsAffected > 0); // Se pelo menos uma linha foi afetada, a exclusão foi bem-sucedida
	    } catch (SQLException e) {
	        System.err.println("Erro ao remover profissional: " + e.getMessage());
	    }
	    return status;
	}
	public List<Profissional> listar() {
		List<Profissional> profissionais = new ArrayList<>();
		String sql = "SELECT * FROM Profissionais";
		
		try (PreparedStatement pst = conexao.prepareStatement(sql)){
			ResultSet rs = pst.executeQuery();
			while(rs.next()) {
				Profissional p = new Profissional(
						rs.getInt("id"),
                        rs.getBoolean("isPersonal"),
						rs.getBoolean("isNutricionista"), 
						rs.getString("crn")
						);
				profissionais.add(p);
			}
		} catch (SQLException e) {
			System.err.println("Erro ao tentar buscar profissionais: " + e.getMessage());
		}
		return profissionais;
	}
}
