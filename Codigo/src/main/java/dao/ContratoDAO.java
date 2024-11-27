package dao;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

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
}
