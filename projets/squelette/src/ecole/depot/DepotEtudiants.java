package ecole.depot;

import ecole.modele.Promotion;

/** Le contrat : savoir enregistrer une promotion et la relire. Le reste du programme ne connaît que lui. */
public interface DepotEtudiants {
    void sauvegarder(Promotion promotion) throws DepotException;

    Promotion charger() throws DepotException;
}
