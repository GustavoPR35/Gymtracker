package dao;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import model.Contrato;

public class ContratoDAO extends DAO{
	public ContratoDAO() {
		super();
		conectar();
	}
	@Override
    public void close() {
        super.close();
    }
	public int insert(Contrato contrato) {
		int generatedId = -1;
        String sql = "INSERT INTO Contrato (idProfissional, idUsuario, idAnuncio, dataInicio, dataFim, status) VALUES (?, ?, ?, ?, ?, ?)";

        try (PreparedStatement pst = conexao.prepareStatement(sql,  PreparedStatement.RETURN_GENERATED_KEYS)) {
        	pst.setInt(1, contrato.getIdProfissional());
            pst.setInt(2, contrato.getIdUsuario());
            pst.setInt(3, contrato.getIdAnuncio());
            pst.setDate(4, contrato.getDataInicio());
            pst.setDate(5, contrato.getDataFim());
            pst.setBoolean(6, contrato.getStatus());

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
            System.err.println("Erro ao inserir contrato: " + e.getMessage());
        }
        return generatedId;
	}
    public List<Contrato> listar(){
        List<Contrato> contratos = new ArrayList<>();
        String sql = "SELECT * FROM Contrato";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
            ResultSet rs = pst.executeQuery();
            while(rs.next()){
                Contrato contrato = new Contrato(
                    rs.getInt("id"),
                    rs.getInt("idProfissional"),
                    rs.getInt("idUsuario"),
                    rs.getInt("idAnuncio"),
                    rs.getDate("dataInicio"),
                    rs.getDate("dataFim"),
                    rs.getBoolean("status")
                );
                contratos.add(contrato);
            }
        } catch (SQLException e) {
            System.err.println("Erro ao buscar contratos: " + e.getMessage());
        }
        return contratos;
    }
	public List<Contrato> getAllById(int idProfissional) {
        List<Contrato> contratos = new ArrayList<>();
        String sql = "SELECT * FROM Contrato WHERE idProfissional = ?";

        try (PreparedStatement pst = conexao.prepareStatement(sql)) {
        	pst.setInt(1, idProfissional);
            ResultSet rs = pst.executeQuery();
            while(rs.next()){
                Contrato contrato = new Contrato(
                    rs.getInt("id"),
                    rs.getInt("idProfissional"),
                    rs.getInt("idUsuario"),
                    rs.getInt("idAnuncio"),
                    rs.getDate("dataInicio"),
                    rs.getDate("dataFim"),
                    rs.getBoolean("status")
                );
                contratos.add(contrato);
            }
        } catch (SQLException e) {
            System.err.println("Erro ao buscar contratos: " + e.getMessage());
        }
        return contratos;
	}
    public boolean remove(int id){
	    boolean status = false;
	    String sql = "DELETE FROM Contrato WHERE id = ?";
	    try (PreparedStatement pst = conexao.prepareStatement(sql)) {
	        pst.setInt(1, id);
	        int rowsAffected = pst.executeUpdate();
	        status = (rowsAffected > 0);
	    } catch (SQLException e) {
	        System.err.println("Erro ao remover contrato: " + e.getMessage());
	    }
	    return status;
    }
}
