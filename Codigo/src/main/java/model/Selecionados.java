package model;

public class Selecionados {
    private int id_usuario;
    private int id_ficha;
    private int id_dieta;
    public Selecionados(){
        this.id_usuario = -1;
        this.id_ficha = -1;
        this.id_dieta = -1;
    }
    public Selecionados(int id_usuario){
        this.id_usuario = id_usuario;
        this.id_ficha = -1;
        this.id_usuario = -1;
    }
    public Selecionados(int id_usuario, int id_ficha){
        this.id_usuario = id_usuario;
        this.id_ficha = id_ficha;
        this.id_usuario = -1;
    }
    public Selecionados(int id_usuario, int id_ficha, int id_dieta){
        this.id_usuario = id_usuario;
        this.id_ficha = id_ficha;
        this.id_dieta = id_dieta;
    }
    public int getIdUsuario(){
        return this.id_usuario;
    }
    public int getIdFicha(){
        return this.id_ficha;
    }
    public int getIdDieta(){
        return this.id_dieta;
    }
    public void setIdUsuario(int id_usuario){
        this.id_usuario = id_usuario;
    }
    public void setIdFicha(int id_ficha){
        this.id_ficha = id_ficha;
    }
    public void setIdDieta(int id_dieta){
        this.id_dieta = id_dieta;
    }
}
