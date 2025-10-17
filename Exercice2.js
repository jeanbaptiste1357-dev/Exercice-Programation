function melangerJoueurs(joueurs) {
    
    for (let i = joueurs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [joueurs[i], joueurs[j]] = [joueurs[j], joueurs[i]];
    }
    return joueurs;
}

function creerPaires(joueurs) {
    const melange = melangerJoueurs([...joueurs]);
    const paires = [];
    let i = 0;
    while (i + 1 < melange.length) {
        paires.push([melange[i], melange[i + 1]]);
        i += 2;
    }
    if (melange.length % 2 === 1) {
        paires.push({ exempt: melange[melange.length - 1] });
    }
    return paires;
}

const joueurs = ["Alice", "Bob", "Charlie", "David", "Eve", "Frank"];
console.log(creerPaires(joueurs));

const joueursImpairs = ["Alice", "Bob", "Charlie", "David", "Eve"];
console.log(creerPaires(joueursImpairs));