package model;

public class AlimentoDieta {
    private int id;
    private int id_alimento;
    private int id_dieta;
    private String nome;
    private double quantidade;
    
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public int getIdAlimento() { return id_alimento; }
    public void setIdAlimento(int idAlimento) { this.id_alimento = idAlimento; }

    public int getIdDieta() { return id_dieta; }
    public void setIdDieta(int idDieta) { this.id_dieta = idDieta; }

    public double getQuantidade() { return quantidade; }
    public void setQuantidade(double quantidade) { this.quantidade = quantidade; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
}
