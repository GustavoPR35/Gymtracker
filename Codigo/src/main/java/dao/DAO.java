package dao;

import java.io.FileInputStream;
import java.io.IOException;
import java.math.BigInteger;
import java.security.MessageDigest;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Properties;

public class DAO implements AutoCloseable {
	protected Connection conexao;

	private static String driverName;
    private static String serverName;
    private static String mydatabase;
    private static int porta;
    private static String url;
    private static String username;
    private static String password;
	
	static {
        Properties props = new Properties();
        try (FileInputStream fis = new FileInputStream("C:\\Users\\PC\\Documents\\GitHub\\plmg-cc-ti2-2024-2-g30-gymtracker\\config.properties")) {
            props.load(fis);
            driverName = "org.postgresql.Driver";
            serverName = props.getProperty("DB_SERVER_NAME");
            mydatabase = props.getProperty("DB_NAME");
            porta = Integer.parseInt(props.getProperty("DB_PORT"));
            url = "jdbc:postgresql://" + serverName + ":" + porta + "/" + mydatabase + "?useUnicode=true&characterEncoding=UTF-8";
            username = props.getProperty("DB_USERNAME");
            password = props.getProperty("DB_PASSWORD");
        } catch (IOException e) {
            e.printStackTrace();
        }
    }

	public DAO() {
		conexao = null;
	}
	
	public boolean conectar() {
        boolean status = false;

        try {
            Class.forName(driverName);
            conexao = DriverManager.getConnection(url, username, password);
            status = (conexao != null);
            System.out.println("Conexão efetuada com o postgres!");
        } catch (ClassNotFoundException e) {
            System.err.println("Conexão NÃO efetuada com o postgres -- Driver não encontrado -- " + e.getMessage());
        } catch (SQLException e) {
            System.err.println("Conexão NÃO efetuada com o postgres -- " + e.getMessage());
        }

        return status;
    }
	
	@Override
    public void close() {
        if (conexao != null) {
            try {
                conexao.close();
                System.out.println("Conexão fechada com sucesso!");
            } catch (SQLException e) {
                System.err.println("Erro ao fechar a conexão: " + e.getMessage());
            }
        }
    }
	
	
	public static String toMD5(String senha) throws Exception {
		MessageDigest m = MessageDigest.getInstance("MD5");
		m.update(senha.getBytes(),0, senha.length());
		return new BigInteger(1,m.digest()).toString(16);
	}
}
