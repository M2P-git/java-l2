package ecole.ui;

import ecole.depot.DepotEtudiants;
import ecole.depot.DepotException;
import ecole.modele.EcoleException;
import ecole.modele.Etudiant;
import ecole.modele.Note;
import ecole.modele.Promotion;

import javax.swing.BorderFactory;
import javax.swing.JButton;
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JOptionPane;
import javax.swing.JPanel;
import javax.swing.JScrollPane;
import javax.swing.JTable;
import javax.swing.JTextField;
import javax.swing.table.DefaultTableModel;
import java.awt.BorderLayout;
import java.awt.FlowLayout;
import java.awt.GridLayout;
import java.awt.event.WindowAdapter;
import java.awt.event.WindowEvent;

/**
 * La même application, avec une fenêtre (Swing) au lieu du terminal. Elle utilise les mêmes classes du modèle
 * et le même dépôt : seule l'interface change.
 */
public class FenetreEtudiants extends JFrame {
    private final Promotion promotion;
    private final DepotEtudiants depot;
    private final DefaultTableModel tableau =
            new DefaultTableModel(new Object[] {"Numéro", "Nom", "Notes", "Moyenne"}, 0) {
                @Override
                public boolean isCellEditable(int ligne, int colonne) {
                    return false;                       // on modifie par les boutons, pas dans le tableau
                }
            };
    private final JTable table = new JTable(tableau);
    private final JTextField champNom = new JTextField(12);
    private final JTextField champMatiere = new JTextField(10);
    private final JTextField champNote = new JTextField(4);

    public FenetreEtudiants(Promotion promotion, DepotEtudiants depot) {
        super("Gestion des notes");
        this.promotion = promotion;
        this.depot = depot;

        JButton inscrire = new JButton("Inscrire");
        inscrire.addActionListener(e -> inscrire());
        JPanel haut = new JPanel(new FlowLayout(FlowLayout.LEFT));
        haut.add(new JLabel("Nom :"));
        haut.add(champNom);
        haut.add(inscrire);

        JButton noter = new JButton("Noter l'étudiant sélectionné");
        noter.addActionListener(e -> noter());
        JButton enregistrer = new JButton("Enregistrer");
        enregistrer.addActionListener(e -> enregistrer());
        JPanel bas = new JPanel(new GridLayout(2, 1));
        JPanel ligneNote = new JPanel(new FlowLayout(FlowLayout.LEFT));
        ligneNote.add(new JLabel("Matière :"));
        ligneNote.add(champMatiere);
        ligneNote.add(new JLabel("Note :"));
        ligneNote.add(champNote);
        ligneNote.add(noter);
        JPanel ligneBoutons = new JPanel(new FlowLayout(FlowLayout.RIGHT));
        ligneBoutons.add(enregistrer);
        bas.add(ligneNote);
        bas.add(ligneBoutons);

        JPanel contenu = new JPanel(new BorderLayout(8, 8));
        contenu.setBorder(BorderFactory.createEmptyBorder(10, 10, 10, 10));
        contenu.add(haut, BorderLayout.NORTH);
        contenu.add(new JScrollPane(table), BorderLayout.CENTER);
        contenu.add(bas, BorderLayout.SOUTH);
        setContentPane(contenu);

        // Fermer la fenêtre enregistre, comme « 0 » dans le menu du terminal.
        setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);
        addWindowListener(new WindowAdapter() {
            @Override
            public void windowClosing(WindowEvent e) {
                enregistrer();
            }
        });
        setSize(640, 420);
        setLocationRelativeTo(null);
        rafraichir();
    }

    /** Recopie la promotion dans le tableau affiché. */
    private void rafraichir() {
        tableau.setRowCount(0);
        for (Etudiant e : promotion.getEtudiants()) {
            tableau.addRow(new Object[] {e.getNumero(), e.getNom(), e.getNotes().size(),
                                         String.format("%.2f", e.moyenne())});
        }
    }

    private void inscrire() {
        try {
            promotion.inscrire(new Etudiant(promotion.prochainNumero(), champNom.getText()));
            champNom.setText("");
            rafraichir();
        } catch (EcoleException ex) {
            refuser(ex.getMessage());
        }
    }

    private void noter() {
        int ligne = table.getSelectedRow();
        if (ligne < 0) {
            refuser("sélectionnez d'abord un étudiant dans le tableau");
            return;
        }
        int numero = (int) tableau.getValueAt(ligne, 0);
        try {
            double valeur = Double.parseDouble(champNote.getText().strip().replace(',', '.'));
            promotion.noter(numero, new Note(champMatiere.getText(), valeur));
            champNote.setText("");
            rafraichir();
            table.setRowSelectionInterval(ligne, ligne);
        } catch (NumberFormatException ex) {
            refuser("« " + champNote.getText() + " » n'est pas un nombre");
        } catch (EcoleException ex) {
            refuser(ex.getMessage());
        }
    }

    private void enregistrer() {
        try {
            depot.sauvegarder(promotion);
        } catch (DepotException ex) {
            refuser("rien n'a été enregistré : " + ex.getMessage());
        }
    }

    private void refuser(String message) {
        JOptionPane.showMessageDialog(this, message, "Refusé", JOptionPane.WARNING_MESSAGE);
    }
}
