function analyserAchats(achats, seuilPrix) {
    let sommePrix = 0, nombreAchats = 0, categories = {};

    for (let i = 0; i < achats.length; i++) {
        let achat = achats[i];

        if (achat.p > seuilPrix) {
            sommePrix += achat.p;
            nombreAchats++;

            if (!categories[achat.c]) {
                categories[achat.c] = 1;
            } else {
                categories[achat.c]++;
            }
        }
    }

    let moyennePrix = sommePrix / nombreAchats;
    let categorieMax = null, maxOccurence = 0;

    for (let categorie in categories) {
        if (categories[categorie] > maxOccurence) {
            maxOccurence = categories[categorie];
            categorieMax = categorie;
        }
    }

    console.log("Moyenne :", moyennePrix, "Catégorie la plus fréquente :", categorieMax);
}

// Exemple d'appel :
analyserAchats([
    { p: 50, c: "tech" },
    { p: 120, c: "clothes" },
    { p: 500, c: "tech" },
    { p: 90, c: "home" },
    { p: 500, c: "tech" },
], 100);