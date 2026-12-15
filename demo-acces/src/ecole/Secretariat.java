package ecole;

// Même paquet que Personne, mais pas une fille.
public class Secretariat {
    public void consulter(Personne p) {
        System.out.println(p.telephone);    // ✔ (rien) : même paquet
        System.out.println(p.nom);          // ✔ protected : même paquet
        System.out.println(p.getNom());     // ✔ public
        System.out.println(p.motDePasse);   // ✘ private : refusé
    }
}
