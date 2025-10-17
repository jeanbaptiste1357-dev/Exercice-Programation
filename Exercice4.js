function afficherUtilisateurTop(utilisateurs, seuil) {
    let resultats = [];

    for (let i = 0; i < utilisateurs.length; i++) {
        let utilisateur = utilisateurs[i];
        let somme = 0;

        for (let j = 0; j < utilisateur.s.length; j++) {
            if (utilisateur.s[j] >= seuil) {
                somme += utilisateur.s[j];
            }
        }

        if (somme > 0) {
            resultats.push({ nom: utilisateur.n, total: somme });
        }
    }

    resultats.sort(function(a, b) {
        return b.total - a.total;
    });

    let meilleurUtilisateur = resultats[0] ? resultats[0].nom : null;
    console.log("Top:", meilleurUtilisateur);
}

// Exemple d'appel :
afficherUtilisateurTop([
    { n: "alice", s: [10, 20, 5, 40] },
    { n: "bob", s: [5, 5, 5, 5] },
    { n: "charlie", s: [50, 10, 30] }
], 10);