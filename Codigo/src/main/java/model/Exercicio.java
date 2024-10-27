package model;

public class Exercicio {
    /*
     * Atributos
     */
    private int id;
    private String nome;
    private String musculo;
    private String execucao;
    private String equipamento;

    /*
     * Construtores
     */
    public Exercicio() {
        this.id = -1;
        this.nome = "";
        this.musculo = "";
        this.execucao = "";
        this.equipamento = "";
    }

    public Exercicio(int id, String nome, String musculo, String execucao, String equipamento) {
        this.id = id;
        this.nome = nome;
        this.musculo = musculo;
        this.execucao = execucao;
        this.equipamento = equipamento;
    }

    public Exercicio(String nome, String musculo, String execucao, String equipamento) {
        this.nome = nome;
        this.musculo = musculo;
        this.execucao = execucao;
        this.equipamento = equipamento;
    }

    /*
	 * Getters e Setters
	 */
	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public String getNome() {
		return nome;
	}

	public void setNome(String nome) {
		this.nome = nome;
	}

    public String getMusculo() {
		return musculo;
	}

	public void setMusculo(String musculo) {
		this.musculo = musculo;
	}

    public String getExecucao() {
		return execucao;
	}

	public void setExecucao(String execucao) {
		this.execucao = execucao;
	}

    public String getEquipamento() {
        return equipamento;
    }

    public void setEquipamento(String equipamento) {
        this.equipamento = equipamento;
    }

    /*
     * Métodos
     */
    public void imprimir() {
        System.out.printf("id: %d, "
                        + "nome: %s, "
                        + "musculo: %s, "
                        + "equipamento: %s%n", 
                        this.getId(), this.getNome(), this.getMusculo(), this.getEquipamento());
    }

    public void imprimirComExec() {
        System.out.printf("id: %d, "
                        + "nome: %s, "
                        + "musculo: %s, "
                        + "execucao: %s%n", 
                        this.getId(), this.getNome(), this.getMusculo(), this.getExecucao());
    }
}