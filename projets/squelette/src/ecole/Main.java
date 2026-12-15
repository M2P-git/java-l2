package ecole;

import ecole.depot.DepotCsv;
import ecole.depot.DepotEtudiants;
import ecole.depot.DepotException;
import ecole.depot.DepotSqlite;
import ecole.modele.Promotion;
import ecole.ui.FenetreEtudiants;
import ecole.ui.MenuTerminal;

import javax.swing.SwingUtilities;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;

/**
 * Le point d'entrée. Un seul argument choisit la façon d'enregistrer et l'interface :
 *   csv      terminal + fichiers donnees/etudiants.csv et donnees/notes.csv   (par défaut)
 *   sqlite   terminal + base donnees/ecole.db
 *   fenetre  fenêtre Swing + base donnees/ecole.db
 */
public class Main {
    public static void main(String[] args) {
        String mode = args.length > 0 ? args[0] : "csv";
        try {
            Files.createDirectories(Path.of("donnees"));
            DepotEtudiants depot = switch (mode) {
                case "csv" -> new DepotCsv(Path.of("donnees"));
                case "sqlite", "fenetre" -> new DepotSqlite("donnees/ecole.db");
                default -> throw new IllegalArgumentException("mode inconnu : " + mode + " (csv, sqlite ou fenetre)");
            };
            Promotion promotion = depot.charger();      // on reprend là où on s'était arrêté
            if (mode.equals("fenetre")) {
                SwingUtilities.invokeLater(() -> new FenetreEtudiants(promotion, depot).setVisible(true));
            } else {
                new MenuTerminal(promotion, depot, new Scanner(System.in)).lancer();
            }
        } catch (DepotException e) {
            System.out.println("Impossible de lire les données : " + e.getMessage());
        } catch (Exception e) {
            System.out.println("Erreur : " + e.getMessage());
        }
    }
}
