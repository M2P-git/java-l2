package ecole.ui;

import ecole.depot.DepotEtudiants;
import ecole.depot.DepotException;
import ecole.modele.EcoleException;
import ecole.modele.Etudiant;
import ecole.modele.Note;
import ecole.modele.Promotion;

import java.util.Scanner;

/**
 * Le dialogue dans le terminal. Le Scanner est passé en paramètre : System.in dans le vrai programme, un texte
 * tout prêt pour un test (new Scanner("1\nYassine\n0\n")).
 */
public class MenuTerminal {
    private final Promotion promotion;
    private final DepotEtudiants depot;
    private final Scanner clavier;

    public MenuTerminal(Promotion promotion, DepotEtudiants depot, Scanner clavier) {
        this.promotion = promotion;
        this.depot = depot;
        this.clavier = clavier;
    }

    public void lancer() {
        System.out.println("=== Gestion des notes : " + promotion.nombre() + " étudiant(s) chargé(s) ===");
        boolean continuer = true;
        while (continuer) {
            System.out.println();
            System.out.println("1. Inscrire un étudiant");
            System.out.println("2. Ajouter une note");
            System.out.println("3. Afficher un bulletin");
            System.out.println("4. Classement");
            System.out.println("5. Enregistrer");
            System.out.println("0. Enregistrer et quitter");
            int choix = lireEntier("Votre choix : ");
            try {
                switch (choix) {
                    case 1 -> inscrire();
                    case 2 -> noter();
                    case 3 -> bulletin();
                    case 4 -> classement();
                    case 5 -> enregistrer();
                    case 0 -> {
                        enregistrer();
                        continuer = false;
                    }
                    default -> System.out.println("Choix inconnu : " + choix);
                }
            } catch (EcoleException e) {
                System.out.println("Refusé : " + e.getMessage());     // on prévient, et le menu continue
            }
        }
        System.out.println("Au revoir.");
    }

    private void inscrire() throws EcoleException {
        String nom = lireTexte("Nom : ");
        Etudiant e = new Etudiant(promotion.prochainNumero(), nom);
        promotion.inscrire(e);
        System.out.println("Inscrit : " + e.fiche());
    }

    private void noter() throws EcoleException {
        int numero = lireEntier("Numéro de l'étudiant : ");
        String matiere = lireTexte("Matière : ");
        double valeur = lireDecimal("Note sur 20 : ");
        promotion.noter(numero, new Note(matiere, valeur));
        System.out.println("Note ajoutée.");
    }

    private void bulletin() throws EcoleException {
        int numero = lireEntier("Numéro de l'étudiant : ");
        Etudiant e = promotion.chercher(numero);
        if (e == null) {
            throw new EcoleException("aucun étudiant n° " + numero);
        }
        System.out.println("Bulletin de " + e.getNom());
        for (Note n : e.getNotes()) {
            System.out.printf("  %-12s %5.2f%n", n.getMatiere(), n.getValeur());
        }
        System.out.printf("  %-12s %5.2f%n", "moyenne", e.moyenne());
    }

    private void classement() {
        int rang = 1;
        for (Etudiant e : promotion.classement()) {
            System.out.println(rang + ". " + e.fiche());
            rang++;
        }
    }

    private void enregistrer() {
        try {
            depot.sauvegarder(promotion);
            System.out.println("Enregistré (" + promotion.nombre() + " étudiant(s)).");
        } catch (DepotException e) {
            System.out.println("ATTENTION, rien n'a été enregistré : " + e.getMessage());
        }
    }

    // --- lire au clavier : on redemande tant que la réponse ne convient pas ---

    private String lireTexte(String question) {
        System.out.print(question);
        return clavier.nextLine().strip();
    }

    private int lireEntier(String question) {
        while (true) {
            String reponse = lireTexte(question);
            try {
                return Integer.parseInt(reponse);
            } catch (NumberFormatException e) {
                System.out.println("« " + reponse + " » n'est pas un nombre entier.");
            }
        }
    }

    private double lireDecimal(String question) {
        while (true) {
            String reponse = lireTexte(question).replace(',', '.');     // on accepte 12,5 comme 12.5
            try {
                return Double.parseDouble(reponse);
            } catch (NumberFormatException e) {
                System.out.println("« " + reponse + " » n'est pas un nombre.");
            }
        }
    }
}
