package ecole.depot;

import ecole.modele.EcoleException;
import ecole.modele.Etudiant;
import ecole.modele.Note;
import ecole.modele.Promotion;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

/**
 * Deux fichiers texte, comme deux tables :
 *   etudiants.csv   numero;nom
 *   notes.csv       numero;matiere;valeur      (numero relie la note à son étudiant)
 */
public class DepotCsv implements DepotEtudiants {
    private static final String SEP = ";";
    private final Path fichierEtudiants;
    private final Path fichierNotes;

    public DepotCsv(Path dossier) {
        this.fichierEtudiants = dossier.resolve("etudiants.csv");
        this.fichierNotes = dossier.resolve("notes.csv");
    }

    @Override
    public void sauvegarder(Promotion promotion) throws DepotException {
        List<String> etudiants = new ArrayList<>();
        List<String> notes = new ArrayList<>();
        etudiants.add("numero;nom");
        notes.add("numero;matiere;valeur");
        for (Etudiant e : promotion.getEtudiants()) {
            etudiants.add(e.getNumero() + SEP + e.getNom());
            for (Note n : e.getNotes()) {
                notes.add(e.getNumero() + SEP + n.getMatiere() + SEP + n.getValeur());
            }
        }
        try {
            Files.createDirectories(fichierEtudiants.getParent());
            Files.write(fichierEtudiants, etudiants, StandardCharsets.UTF_8);
            Files.write(fichierNotes, notes, StandardCharsets.UTF_8);
        } catch (IOException ex) {
            throw new DepotException("écriture impossible : " + ex.getMessage(), ex);
        }
    }

    @Override
    public Promotion charger() throws DepotException {
        Promotion promotion = new Promotion();
        if (!Files.exists(fichierEtudiants)) {
            return promotion;                         // premier lancement : rien à relire
        }
        try {
            List<String> lignes = Files.readAllLines(fichierEtudiants, StandardCharsets.UTF_8);
            for (String ligne : lignes.subList(1, lignes.size())) {          // on saute l'en-tête
                String[] champs = ligne.split(SEP);
                promotion.inscrire(new Etudiant(Integer.parseInt(champs[0]), champs[1]));
            }
            if (Files.exists(fichierNotes)) {
                lignes = Files.readAllLines(fichierNotes, StandardCharsets.UTF_8);
                for (String ligne : lignes.subList(1, lignes.size())) {
                    String[] champs = ligne.split(SEP);
                    promotion.noter(Integer.parseInt(champs[0]), new Note(champs[1], Double.parseDouble(champs[2])));
                }
            }
        } catch (IOException ex) {
            throw new DepotException("lecture impossible : " + ex.getMessage(), ex);
        } catch (EcoleException | RuntimeException ex) {       // une ligne abîmée dans un fichier
            throw new DepotException("fichier abîmé : " + ex.getMessage(), ex);
        }
        return promotion;
    }
}
