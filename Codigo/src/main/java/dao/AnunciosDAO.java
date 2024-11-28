package dao;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import model.Anuncios;

public class AnunciosDAO extends DAO{
    public AnunciosDAO(){
        super();
        conectar();
    }
    @Override
    public void close() {
        super.close();
    }
    public int insert(Anuncios servico){
        int generatedId = -1;
        String sql = "INSERT INTO Anuncios (profissionalId, tiposervico, descricao, preco, isativo) VALUES (?, ?, ?, ?, ?)";

        try (PreparedStatement pst = conexao.prepareStatement(sql,  PreparedStatement.RETURN_GENERATED_KEYS)) {
            // Definindo os valores dos parâmetros
            pst.setInt(1, servico.getProfissionalId());
            pst.setString(2, servico.getTipoServico());
            pst.setString(3, servico.getDescricao());
            pst.setDouble(4, servico.getPreco());
            pst.setBoolean(5, servico.getIsAtivo());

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
            System.err.println("Erro ao inserir servico: " + e.getMessage());
        }
        return generatedId;
    }
    public Anuncios get(int id){
        Anuncios servico = null;
		String sql = "SELECT * FROM Anuncios WHERE id = ?";
		
		try (PreparedStatement pst = conexao.prepareStatement(sql)) {
			pst.setInt(1, id);
			
			ResultSet rs = pst.executeQuery();
			
			if (rs.next()) {
				servico = new Anuncios(
                        rs.getInt("id"),
						rs.getInt("profissionalId"),
						rs.getString("tiposervico"),
						rs.getString("descricao"),
						rs.getDouble("preco"),
						rs.getBoolean("isAtivo")
						);
			}
		} catch (SQLException e) {
			System.err.println("Erro ao procurar servico: " + e.getMessage()); 
		}
		
		return servico;
    }
    public boolean update(Anuncios servico){
        boolean status = false;
	    String sql = "UPDATE Anuncios SET profissionalId = ?, tiposervico = ?, descricao = ?, preco = ?, isAtivo = ? WHERE id = ?";

	    try (PreparedStatement pst = conexao.prepareStatement(sql)) {
	        // Definindo os valores dos parâmetros
	        pst.setInt(1, servico.getProfissionalId());
	        pst.setString(2, servico.getTipoServico());
	        pst.setString(3, servico.getDescricao());
	        pst.setDouble(4, servico.getPreco());
	        pst.setBoolean(5, servico.getIsAtivo());
            pst.setInt(6, servico.getId());
	        // Executando a atualização
	        int rowsAffected = pst.executeUpdate();
	        status = (rowsAffected > 0); // Se pelo menos uma linha foi afetada, a atualização foi bem-sucedida
	    } catch (SQLException e) {
	        System.err.println("Erro ao atualizar servico: " + e.getMessage());
	    }
	    return status;
    }
    public boolean remove(int id){
        boolean status = false;
	    String sql = "DELETE FROM Anuncios WHERE id = ?";
	    try (PreparedStatement pst = conexao.prepareStatement(sql)) {
	        // Definindo o valor do parâmetro
	        pst.setInt(1, id);
	        // Executando a exclusão
	        int rowsAffected = pst.executeUpdate();
	        status = (rowsAffected > 0); // Se pelo menos uma linha foi afetada, a exclusão foi bem-sucedida
	    } catch (SQLException e) {
	        System.err.println("Erro ao remover Anuncios: " + e.getMessage());
	    }
	    return status;
    }
    public List<Anuncios> listar(){
        List<Anuncios> Anuncios = new ArrayList<>();
		String sql = "SELECT * FROM Anuncios";
		
		try (PreparedStatement pst = conexao.prepareStatement(sql)){
			ResultSet rs = pst.executeQuery();
			while(rs.next()) {
				Anuncios s = new Anuncios(
						rs.getInt("id"), 
						rs.getInt("profissionalId"), 
						rs.getString("tiposervico"), 
						rs.getString("descricao"),
						rs.getDouble("preco"),
						rs.getBoolean("isAtivo")
						);
				Anuncios.add(s);
			}
		} catch (SQLException e) {
			System.err.println("Erro ao tentar buscar anuncios: " + e.getMessage());
		}
		return Anuncios;
    }
}
