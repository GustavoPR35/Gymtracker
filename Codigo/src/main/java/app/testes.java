package app;

import java.util.Scanner;

import dao.Ficha_ExerciciosDAO;
import model.Ficha_Exercicios;

public class testes {

    private static final Scanner sc = new Scanner(System.in);

    public static void main(String[] args) {
        
        try(Ficha_ExerciciosDAO ficha_exerciciosDAO = new Ficha_ExerciciosDAO()) {
            
            //Ficha_Exercicios ficha_exercicios = new Ficha_Exercicios(1, 1, "Segunda", 3, 10, "Nenhuma observação");
            //int idGerado = ficha_exerciciosDAO.insert(ficha_exercicios);
//
            //if (idGerado != -1) {
            //    System.out.println("Ficha de exercícios cadastrada com sucesso!");
            //} else {
            //    System.out.println("Erro ao cadastrar a ficha de exercícios.");
            //}
//
            Ficha_Exercicios ficha_exercicios2 = new Ficha_Exercicios(1, 2, "Terca");
            int idGerado = ficha_exerciciosDAO.insert(ficha_exercicios2);
//
            if (idGerado != -1) {
                System.out.println("Ficha de exercícios cadastrada com sucesso!");
            } else {
                System.out.println("Erro ao cadastrar a ficha de exercícios.");
            }
            

        } catch (Exception e) {
			System.err.println("Erro: " + e.getMessage());
        }

        sc.close();
    }
}