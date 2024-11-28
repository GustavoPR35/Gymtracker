package model;

public class Fichas {
    
    /*
     * Atributos
     */
    private int id_ficha;
    private int id_usuario;
    private int id_criador;
    private String nome;

    public Fichas() {
        this.id_usuario = -1;
        this.id_ficha = -1;
        this.id_criador = -1;
        this.nome = "";
    }

    public Fichas(int id_usuario, int id_criador, int id_ficha, String nome) {
        this.id_usuario = id_usuario;
        this.id_criador = id_criador;
        this.id_ficha = id_ficha;
        this.nome = nome;
    }

    public Fichas(int id_usuario, int id_criador, String nome) {
        this.id_usuario = id_usuario;
        this.id_criador = id_criador;
        this.nome = nome;
    }

    public Fichas(int id_usuario, String nome) {
        this.id_usuario = id_usuario;
        this.nome = nome;
    }

    /*
     * Getters e Setters
     */
    public int getIdUsuario() {
        return id_usuario;
    }

    public void setIdUsuario(int id_usuario) {
        this.id_usuario = id_usuario;
    }

    public int getIdFicha() {
        return id_ficha;
    }

    public void setIdFicha(int id_ficha) {
        this.id_ficha = id_ficha;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public int getIdCriador(){
        return id_criador;
    }

    public void setIdCriador(int id_criador){
        this.id_criador = id_criador;
    }


    
}
