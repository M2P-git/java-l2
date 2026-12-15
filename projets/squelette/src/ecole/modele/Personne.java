package ecole.modele;

/** Ce que toute personne de l'école a en commun : un numéro (la clé) et un nom. */
public abstract class Personne {
    private final int numero;
    private final String nom;

    protected Personne(int numero, String nom) throws EcoleException {
        if (numero <= 0) {
            throw new EcoleException("le numéro doit être positif : " + numero);
        }
        if (nom == null || nom.isBlank()) {
            throw new EcoleException("le nom est vide");
        }
        this.numero = numero;
        this.nom = nom.strip();
    }

    public int getNumero() { return numero; }
    public String getNom() { return nom; }

    /** Une ligne qui présente la personne : chaque sorte de personne l'écrit à sa façon. */
    public abstract String fiche();

    @Override
    public String toString() {
        return fiche();
    }
}
