package ecole.modele;

import java.util.ArrayList;
import java.util.List;

/** Un étudiant : une personne qui a des notes. */
public class Etudiant extends Personne implements Comparable<Etudiant> {
    private final List<Note> notes = new ArrayList<>();

    public Etudiant(int numero, String nom) throws EcoleException {
        super(numero, nom);
    }

    public void ajouterNote(Note note) {
        notes.add(note);
    }

    /** Une copie : on ne laisse pas l'extérieur modifier la liste sans passer par ajouterNote. */
    public List<Note> getNotes() {
        return new ArrayList<>(notes);
    }

    public double moyenne() {
        if (notes.isEmpty()) {
            return 0;
        }
        double somme = 0;
        for (Note n : notes) {
            somme += n.getValeur();
        }
        return somme / notes.size();
    }

    @Override
    public String fiche() {
        return String.format("n° %d  %-12s  %d note(s), moyenne %.2f", getNumero(), getNom(), notes.size(), moyenne());
    }

    /** L'ordre du classement : la meilleure moyenne d'abord. */
    @Override
    public int compareTo(Etudiant autre) {
        return Double.compare(autre.moyenne(), moyenne());
    }
}
