package ecole.depot;

/** Un problème d'enregistrement (fichier illisible, base inaccessible), quelle que soit la façon d'enregistrer. */
public class DepotException extends Exception {
    public DepotException(String message, Throwable cause) {
        super(message, cause);
    }
}
