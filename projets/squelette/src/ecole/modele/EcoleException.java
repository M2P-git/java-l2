package ecole.modele;

/** L'exception du métier : une demande refusée (numéro déjà pris, étudiant inconnu, note hors de 0..20). */
public class EcoleException extends Exception {
    public EcoleException(String message) {
        super(message);
    }
}
