package ecole;

// Une classe avec un membre pour chacun des quatre niveaux d'accès.
public class Personne {
    private String motDePasse = "secret";   // private : seulement le code de Personne
    String telephone = "0600000000";         // (rien) : les classes du paquet ecole
    protected String nom;                    // protected : le paquet ecole, plus les filles où qu'elles soient

    public Personne(String nom) {            // public : tout le monde
        this.nom = nom;
    }

    public String getNom() {
        return nom;
    }

    public boolean verifier(String essai) {  // Personne, elle, voit son motDePasse
        return motDePasse.equals(essai);
    }
}
