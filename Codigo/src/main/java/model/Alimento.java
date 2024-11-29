package model;

public class Alimento {
	private int id;
	private String nome;
	private int calorias;
	private double quantidade;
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
		this.quantidade = 0;
	}
	public Alimento(int id, String nome, int calorias, double carboidratos, double proteinas, double gordura) {
		this.id = id; this.nome = nome; this.calorias = calorias; this.carboidratos = carboidratos;
		this.proteinas = proteinas; this.gordura = gordura; this.quantidade = 0;
	}
	public Alimento(String nome, int calorias, double carboidratos, double proteinas, double gordura) {
		this.nome = nome; this.calorias = calorias; this.carboidratos = carboidratos;
		this.proteinas = proteinas; this.gordura = gordura; this.quantidade = 0;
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
	public double getQuantidade() {
		return this.quantidade;
	}
	public int getCalorias(double quantidade) {
		double caloriasTotais = (getCarboidratos(quantidade) * 4) + (getProteinas(quantidade) * 4) + (getGordura(quantidade) * 9);
		return (int)caloriasTotais;
	}
	public double getCarboidratos(double quantidade) {
		double carboPorGrama = this.carboidratos / 100;
		return carboPorGrama * quantidade;
	}
	public double getProteinas(double quantidade) {
		double proteinaPorGrama = this.proteinas / 100;
		return proteinaPorGrama * quantidade;
	}
	public double getGordura(double quantidade) {
		double gorduraPorGrama = this.gordura / 100; 
		return gorduraPorGrama * quantidade;
	}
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
	public void setQuantidade(double quantidade) {
		this.quantidade = quantidade;
	}
}
