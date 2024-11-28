package model;

public class Dieta {
    private int id;
    private int id_criador;
    private String nome;
    private int idUsuario;
    private int caloriasTotal;
    private double carboTotal;
    private double proteinaTotal;
    private double gorduraTotal;
    public Dieta() {
    	this.id = -1;
        this.id_criador = -1;
    	this.nome = "";
    	this.idUsuario = -1;
    	this.caloriasTotal = -1;
    	this.carboTotal = -1;
    	this.proteinaTotal = -1;
    	this.gorduraTotal = -1;
    }
    public Dieta(int id, int id_criador, String nome, int idUsuario, int caloriasTotal, double carboTotal, double proteinaTotal, double gorduraTotal) {
        this.id = id;
        this.id_criador = id_criador;
        this.nome = nome;
        this.idUsuario = idUsuario;
        this.caloriasTotal = caloriasTotal;
        this.carboTotal = carboTotal;
        this.proteinaTotal = proteinaTotal;
        this.gorduraTotal = gorduraTotal;
    }
    public Dieta(String nome, int idUsuario, int caloriasTotal, double carboTotal, double proteinaTotal, double gorduraTotal, int idCriador) {
        this.nome = nome;
        this.idUsuario = idUsuario;
        this.caloriasTotal = caloriasTotal;
        this.carboTotal = carboTotal;
        this.proteinaTotal = proteinaTotal;
        this.gorduraTotal = gorduraTotal;
        this.id_criador = idCriador;
    }
    public Dieta(String nome, int idUsuario, int caloriasTotal, double carboTotal, double proteinaTotal, double gorduraTotal) {
        this.nome = nome;
        this.idUsuario = idUsuario;
        this.caloriasTotal = caloriasTotal;
        this.carboTotal = carboTotal;
        this.proteinaTotal = proteinaTotal;
        this.gorduraTotal = gorduraTotal;
    }
    public int getId() { 
    	return id; 
    }
    public void setId(int id) { 
    	this.id = id; 
    }
    public int getIdCriador(){
        return id_criador;
    }
    public void setIdCriador(int id_criador){
        this.id_criador = id_criador;
    }
    public String getNome() { 
    	return nome; 
    }
    public void setNome(String nome) { 
    	this.nome = nome; 
    }
    public int getIdUsuario() { 
    	return idUsuario; 
    }
    public void setIdUsuario(int idUsuario) { 
    	this.idUsuario = idUsuario; 
    }
    public int getCaloriasTotal() { 
    	return caloriasTotal; 
    }
    public void setCaloriasTotal(int caloriasTotal) { 
    	this.caloriasTotal = caloriasTotal; 
    }
    public double getCarboTotal() { 
    	return carboTotal; 
    }
    public void setCarboTotal(double carboTotal) { 
    	this.carboTotal = carboTotal; 
    }
    public double getProteinaTotal() { 
    	return proteinaTotal; 
    }
    public void setProteinaTotal(double proteinaTotal) { 
    	this.proteinaTotal = proteinaTotal; 
    }
    public double getGorduraTotal() { 
    	return gorduraTotal; 
    }
    public void setGorduraTotal(double gorduraTotal) { 
    	this.gorduraTotal = gorduraTotal; 
    }
}
