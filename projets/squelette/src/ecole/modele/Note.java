package ecole.modele;

/** Une note sur 20 dans une matière. Une note fausse ne peut pas exister : le constructeur la refuse. */
public class Note {
    private final String matiere;
    private final double valeur;

    public Note(String matiere, double valeur) throws EcoleException {
        if (matiere == null || matiere.isBlank()) {
            throw new EcoleException("la matière est vide");
        }
        if (valeur < 0 || valeur > 20) {
            throw new EcoleException("note hors de 0..20 : " + valeur);
        }
        this.matiere = matiere.strip();
        this.valeur = valeur;
    }

    public String getMatiere() { return matiere; }
    public double getValeur() { return valeur; }

    @Override
    public String toString() {
        return matiere + " " + valeur;
    }
}
