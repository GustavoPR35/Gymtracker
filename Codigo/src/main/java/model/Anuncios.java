package model;

public class Anuncios {
    private int id;
    private int profissionalId;
    private String tipoServico;
    private String descricao;
    private double preco;
    private boolean isAtivo;
    public Anuncios(int id, int profissionalId, String tipoServico, String descricao, double preco, boolean isAtivo){
        this.id = id; this.profissionalId = profissionalId; this.tipoServico = tipoServico; this.descricao = descricao; this.preco = preco;
        this.isAtivo = isAtivo;
    }
    public Anuncios(int profissionalId, String tipoServico, String descricao, double preco, boolean isAtivo){
        this.profissionalId = profissionalId; this.tipoServico = tipoServico; this.descricao = descricao; this.preco = preco;
        this.isAtivo = isAtivo;
    }
    public void setId(int id){
        this.id = id;
    }
    public void setProfissionalId(int profissionalId){
        this.profissionalId = profissionalId;
    }
    public void setTipoServico(String tipoServico){
        this.tipoServico = tipoServico;
    }
    public void setDescricao(String descricao){
        this.descricao = descricao;
    }
    public void setPreco(double preco){
        this.preco = preco;
    }
    public void ativarOuDesativar(){
        this.isAtivo = !this.isAtivo;
    }
    public int getId(){
        return this.id;
    }
    public int getProfissionalId(){
        return this.profissionalId;
    }
    public String getTipoServico(){
        return this.tipoServico;
    }
    public String getDescricao(){
        return this.descricao;
    }
    public double getPreco(){
        return this.preco;
    }
    public boolean getIsAtivo(){
        return this.isAtivo;
    }
}
