package model;

import java.sql.Date;

public class Profissional extends Usuario {
    private boolean isPersonal;
    private boolean isNutricionista;
    private String crn;
    public Profissional(boolean isPersonal, boolean isNutricionista, String crn){
        super();
        this.isPersonal = isPersonal; this.isNutricionista = isNutricionista; this.crn = crn;
    }
    public Profissional(int id, boolean isPersonal, boolean isNutricionista, String crn){
        super(id);
        this.isPersonal = isPersonal;
        this.isNutricionista = isNutricionista;
        this.crn = crn;
    }
    public Profissional(int id, String nome, String email){
        super(id, nome, email);
        this.isPersonal = false;
        this.isNutricionista = false;
        this.crn = null;
    }
    public Profissional(int id, String nome, String email, Date data_nascimento, double altura, double peso, String foto_perfil, boolean isPersonal, boolean isNutricionista, String crn){
        super(id,nome,email, data_nascimento, altura, peso, foto_perfil);
        this.isNutricionista = isNutricionista;
        this.crn = crn;
    }
    public void setIsNutricionista(){
        this.isNutricionista = true;
    }
    public void setCrn(String crn){
        this.crn = getIsNutricionista() ? crn : null;
    }
    public boolean getIsNutricionista(){
        return this.isNutricionista;
    }
    public boolean getIsPersonal(){
        return this.isPersonal;
    }
    public String getCrn(){
        return this.crn;
    }
    public boolean podeCriarDieta(){
        return this.isNutricionista != false;
    }
    
}
