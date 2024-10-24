package model;

public class Ficha_Exercicios {
    
    /*
     * Atributos
     */
    private int id_ficha;
    private int id_exercicio;
    private String dia_semana;
    private int series;
    private int repeticoes;
    private double peso;
    private String observacoes;

    public Ficha_Exercicios() {
        this.id_ficha = -1;
        this.id_exercicio = -1;
        this.dia_semana = "";
        this.series = -1;
        this.repeticoes = -1;
        this.peso = -1;
        this.observacoes = "";
    }

    public Ficha_Exercicios(int id_ficha, int id_exercicio, String dia_semana, int series, int repeticoes, double peso, String observacoes) {
        this.id_ficha = id_ficha;
        this.id_exercicio = id_exercicio;
        this.dia_semana = dia_semana;
        this.series = series;
        this.repeticoes = repeticoes;
        this.peso = peso;
        this.observacoes = observacoes;
    }

    public Ficha_Exercicios(int id_ficha, int id_exercicio, String dia_semana) {
        this.id_ficha = id_ficha;
        this.id_exercicio = id_exercicio;
        this.dia_semana = dia_semana;
        this.series = 0;
        this.repeticoes = 0;
        this.peso = 0;
        this.observacoes = "Nenhuma observação";
    }

    /*
     * Getters e Setters
     */
    public int getIdFicha() {
        return id_ficha;
    }

    public void setIdFicha(int id_ficha) {
        this.id_ficha = id_ficha;
    }

    public int getIdExercicio() {
        return id_exercicio;
    }

    public void setIdExercicio(int id_exercicio) {
        this.id_exercicio = id_exercicio;
    }

    public String getDiaSemana() {
        return dia_semana;
    }

    public void setDiaSemana(String dia_semana) {
        this.dia_semana = dia_semana;
    }

    public int getSeries() {
        return series;
    }

    public void setSeries(int series) {
        this.series = series;
    }

    public int getRepeticoes() {
        return repeticoes;
    }

    public void setRepeticoes(int repeticoes) {
        this.repeticoes = repeticoes;
    }

    public double getPeso() {
        return peso;
    }

    public void setPeso(int peso) {
        this.peso = peso;
    }

    public String getObservacoes() {
        return observacoes;
    }

    public void setObservacoes(String observacoes) {
        this.observacoes = observacoes;
    }

}
