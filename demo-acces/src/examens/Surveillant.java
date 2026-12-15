package examens;

import ecole.Personne;

// Une fille de Personne, dans un AUTRE paquet.
public class Surveillant extends Personne {
    public Surveillant(String nom) {
        super(nom);
    }

    public void presenter() {
        System.out.println(nom);            // ✔ protected : une fille voit le nom qu'elle hérite
        System.out.println(getNom());       // ✔ public
        System.out.println(telephone);      // ✘ (rien) : autre paquet, même pour une fille
        System.out.println(motDePasse);     // ✘ private : refusé
    }
}
