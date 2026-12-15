package ecole.modele;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/** Tous les étudiants : c'est l'équivalent, en mémoire, d'une table dont la clé est le numéro. */
public class Promotion {
    private final List<Etudiant> etudiants = new ArrayList<>();

    public void inscrire(Etudiant e) throws EcoleException {
        if (chercher(e.getNumero()) != null) {
            throw new EcoleException("le numéro " + e.getNumero() + " est déjà pris");
        }
        etudiants.add(e);
    }

    /** L'étudiant qui a ce numéro, ou null. */
    public Etudiant chercher(int numero) {
        for (Etudiant e : etudiants) {
            if (e.getNumero() == numero) {
                return e;
            }
        }
        return null;
    }

    public void noter(int numero, Note note) throws EcoleException {
        Etudiant e = chercher(numero);
        if (e == null) {
            throw new EcoleException("aucun étudiant n° " + numero);
        }
        e.ajouterNote(note);
    }

    /** Le premier numéro libre : un de plus que le plus grand. */
    public int prochainNumero() {
        int max = 0;
        for (Etudiant e : etudiants) {
            max = Math.max(max, e.getNumero());
        }
        return max + 1;
    }

    public List<Etudiant> getEtudiants() {
        return new ArrayList<>(etudiants);
    }

    public List<Etudiant> classement() {
        List<Etudiant> copie = getEtudiants();
        Collections.sort(copie);
        return copie;
    }

    public int nombre() {
        return etudiants.size();
    }
}
