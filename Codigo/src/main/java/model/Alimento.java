package model;

public class Alimento {
	private int id;
	private String nome;
	private int calorias;
<<<<<<< HEAD
	private double quantidade;
=======
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
	private double carboidratos;
	private double proteinas;
	private double gordura;
	public Alimento() {
		this.id = -1;
		this.nome = "";
		this.calorias = -1;
		this.carboidratos = -1;
		this.proteinas = -1;
		this.gordura = -1;
<<<<<<< HEAD
		this.quantidade = 0;
	}
	public Alimento(int id, String nome, int calorias, double carboidratos, double proteinas, double gordura) {
		this.id = id; this.nome = nome; this.calorias = calorias; this.carboidratos = carboidratos;
		this.proteinas = proteinas; this.gordura = gordura; this.quantidade = 0;
=======
	}
	public Alimento(int id, String nome, int calorias, double carboidratos, double proteinas, double gordura) {
		this.id = id; this.nome = nome; this.calorias = calorias; this.carboidratos = carboidratos;
		this.proteinas = proteinas; this.gordura = gordura;
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
	}
	public int getId() {
		return this.id;
	}
	public String getNome() {
		return this.nome;
	}
	public int getCalorias() {
		return this.calorias;
	}
	public double getCarboidratos() {
		return this.carboidratos;
	}
	public double getProteinas() {
		return this.proteinas;
	}
	public double getGordura() {
		return this.gordura;
	}
<<<<<<< HEAD
	public double getQuantidade() {
		return this.quantidade;
	}
=======
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
	public void setId(int id) {
		this.id = id;
	}
	public void setNome(String nome) {
		this.nome = nome;
	}
	public void setCalorias(int calorias) {
		this.calorias = calorias;
	}
	public void setCarboidratos(double carboidratos) {
		this.carboidratos = carboidratos;
	}
	public void setProteinas(double proteinas) {
		this.proteinas = proteinas;
	}
	public void setGordura(double gordura) {
		this.gordura = gordura;
	}
<<<<<<< HEAD
	public void setQuantidade(double quantidade) {
		this.quantidade = quantidade;
	}
=======
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
}
