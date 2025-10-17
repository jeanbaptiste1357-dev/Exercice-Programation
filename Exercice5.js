function filtrerEtTrierProduits(produits, prixMin, prixMax, critereTri) {
   
    const produitsFiltres = produits.filter(produit =>
        produit.price >= prixMin && produit.price <= prixMax
    );


    if (critereTri === "name") {
        produitsFiltres.sort((a, b) => a.name.localeCompare(b.name));
    } else if (critereTri === "price") {
        produitsFiltres.sort((a, b) => a.price - b.price);
    } else {
        console.log("Critère de tri non reconnu :", critereTri);
    }

    return produitsFiltres;
}

const catalogue = [
    { name: "Sneakers", price: 80 },
    { name: "Hat", price: 25 },
    { name: "Watch", price: 120 },
    { name: "Socks", price: 10 }
];

const resultat = filtrerEtTrierProduits(catalogue, 20, 100, "price");
console.log("Résultat final :", resultat);