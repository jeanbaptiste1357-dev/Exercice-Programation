function calculerMoyenne(scores) {
    if (!scores || scores.length === 0) return null;
    return scores.reduce((acc, val) => acc + val, 0) / scores.length;
}

function evaluerJoueurs(joueurs) {

    const joueursActifs = joueurs
        .filter(joueur => joueur.isActive && joueur.levelScores.length > 0)
        .map(joueur => ({
            name: joueur.name,
            avg: calculerMoyenne(joueur.levelScores)
        }));

    joueursActifs.sort((a, b) => b.avg - a.avg);


    joueursActifs.forEach((joueur, index) => {
        joueur.rank = index + 1;
    });

    return joueurs.map(joueur => {
        const actifClasse = joueursActifs.find(j => j.name === joueur.name);
        return {
            name: joueur.name,
            avg: actifClasse ? actifClasse.avg : null,
            rank: actifClasse ? actifClasse.rank : null,
            active: joueur.isActive
        };
    });
}

const joueurs = [
    { name: "Alice", isActive: true, levelScores: [50, 60, 80] },
    { name: "Bob", isActive: false, levelScores: [90, 95, 100] },
    { name: "Charlie", isActive: true, levelScores: [100] },
    { name: "Dylan", isActive: true, levelScores: [] },
];

console.log(evaluerJoueurs(joueurs));