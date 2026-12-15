package examens;

import ecole.Personne;

// Un autre paquet, et aucun lien avec Personne.
public class Visiteur {
    public void regarder(Personne p) {
        System.out.println(p.getNom());     // ✔ public
        System.out.println(p.nom);          // ✘ protected : ni même paquet, ni fille
        System.out.println(p.telephone);    // ✘ (rien) : autre paquet
    }
}
