package model;

public class AlimentoDieta {
    private int id_alimento;
    private int id_dieta;
    private double quantidade;
    
    
    public int getIdAlimento() { return id_alimento; }
    public void setIdAlimento(int idAlimento) { this.id_alimento = idAlimento; }

    public int getIdDieta() { return id_dieta; }
    public void setIdDieta(int idDieta) { this.id_dieta = idDieta; }


    public double getQuantidade() { return quantidade; }
    public void setQuantidade(double quantidade) { this.quantidade = quantidade; }
}
