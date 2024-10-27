package app;

import java.util.List;
import java.util.Scanner;

import dao.ExercicioDAO;
import model.Exercicio;

public class testeExerc {

    private static final Scanner sc = new Scanner(System.in);

    public static void main(String[] args) {
        
        try(ExercicioDAO exercicioDAO = new ExercicioDAO()) {

            Exercicio exercicio1 = new Exercicio(
                "Supino reto",
                "Peitoral",
                "Deite-se em um banco reto, segure a barra com as mãos afastadas na largura dos ombros e desça até a barra tocar o peito.",
                "Barra"
            );

            Exercicio exercicio2 = new Exercicio(
                "Rosca direta",
                "Bíceps",
                "De pé, segure a barra com as mãos afastadas na largura dos ombros e suba até a barra tocar os ombros.",
                "Barra"
            );

            exercicioDAO.insert(exercicio1);
            exercicioDAO.insert(exercicio2);

            List<Exercicio> exercicios = exercicioDAO.listar();

            for (Exercicio e : exercicios) {
                e.imprimir();
            }

        } catch (Exception e) {
			System.err.println("Erro: " + e.getMessage());
        }

        sc.close();
    }
}
