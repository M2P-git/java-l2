package ecole.depot;

import ecole.modele.EcoleException;
import ecole.modele.Etudiant;
import ecole.modele.Note;
import ecole.modele.Promotion;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

/** Une base SQLite : un seul fichier (ecole.db), deux tables. Le pilote est dans lib/ (voir le README). */
public class DepotSqlite implements DepotEtudiants {
    private final String url;

    public DepotSqlite(String fichier) throws DepotException {
        this.url = "jdbc:sqlite:" + fichier;
        try (Connection c = DriverManager.getConnection(url); Statement s = c.createStatement()) {
            s.executeUpdate("""
                    CREATE TABLE IF NOT EXISTS etudiant (
                        numero INTEGER PRIMARY KEY,
                        nom    TEXT NOT NULL)""");
            s.executeUpdate("""
                    CREATE TABLE IF NOT EXISTS note (
                        id      INTEGER PRIMARY KEY AUTOINCREMENT,
                        numero  INTEGER NOT NULL REFERENCES etudiant(numero),
                        matiere TEXT NOT NULL,
                        valeur  REAL NOT NULL CHECK (valeur BETWEEN 0 AND 20))""");
        } catch (SQLException ex) {
            throw new DepotException("base inaccessible : " + ex.getMessage(), ex);
        }
    }

    /** On réécrit tout, dans une transaction : soit tout est enregistré, soit rien. */
    @Override
    public void sauvegarder(Promotion promotion) throws DepotException {
        try (Connection c = DriverManager.getConnection(url)) {
            c.setAutoCommit(false);
            try (Statement s = c.createStatement();
                 PreparedStatement insEtudiant = c.prepareStatement("INSERT INTO etudiant(numero, nom) VALUES (?, ?)");
                 PreparedStatement insNote = c.prepareStatement(
                         "INSERT INTO note(numero, matiere, valeur) VALUES (?, ?, ?)")) {
                s.executeUpdate("DELETE FROM note");
                s.executeUpdate("DELETE FROM etudiant");
                for (Etudiant e : promotion.getEtudiants()) {
                    insEtudiant.setInt(1, e.getNumero());
                    insEtudiant.setString(2, e.getNom());
                    insEtudiant.executeUpdate();
                    for (Note n : e.getNotes()) {
                        insNote.setInt(1, e.getNumero());
                        insNote.setString(2, n.getMatiere());
                        insNote.setDouble(3, n.getValeur());
                        insNote.executeUpdate();
                    }
                }
                c.commit();
            } catch (SQLException ex) {
                c.rollback();
                throw ex;
            }
        } catch (SQLException ex) {
            throw new DepotException("enregistrement impossible : " + ex.getMessage(), ex);
        }
    }

    @Override
    public Promotion charger() throws DepotException {
        Promotion promotion = new Promotion();
        try (Connection c = DriverManager.getConnection(url); Statement s = c.createStatement()) {
            try (ResultSet r = s.executeQuery("SELECT numero, nom FROM etudiant ORDER BY numero")) {
                while (r.next()) {
                    promotion.inscrire(new Etudiant(r.getInt("numero"), r.getString("nom")));
                }
            }
            try (ResultSet r = s.executeQuery("SELECT numero, matiere, valeur FROM note ORDER BY id")) {
                while (r.next()) {
                    promotion.noter(r.getInt("numero"), new Note(r.getString("matiere"), r.getDouble("valeur")));
                }
            }
        } catch (SQLException ex) {
            throw new DepotException("lecture impossible : " + ex.getMessage(), ex);
        } catch (EcoleException ex) {
            throw new DepotException("base incohérente : " + ex.getMessage(), ex);
        }
        return promotion;
    }
}
