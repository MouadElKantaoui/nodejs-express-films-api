const express = require("express");
const bodyParser = require("body-parser");
const app = express();

app.use(bodyParser.json());

const films = [
    {
        id: 1,
        titre: "titre 1",
        realisateur: "realisateur 1",
        annee_sortie: 2000
    },
    {
        id: 2,
        titre: "titre 2",
        realisateur: "realisateur 2",
        annee_sortie: 2005
    }
];

// Route GET pour récupérer tous les films
app.get("/films", function (req, res) {

    res.setHeader("institut", "teccart");
    res.status(200).send(films);
});

// Route GET pour récupérer un film par ID
app.get("/films/:id", function (req, res) {
    const id = parseInt(req.params.id);
    const film = films.find(f => f.id === id);

    if (!film) {
        return res.status(404).send("Le film demandé n'existe pas.");
    }

    res.send(film);
});

// Route POST pour ajouter un nouveau film
app.post("/films", function (req, res) {
    const { titre, realisateur, annee_sortie } = req.body;

    if (!titre || !realisateur || !annee_sortie) {
        return res.status(400).send("Veuillez fournir tous les champs nécessaires.");
    }

    const film = {
        id: films.length + 1,
        titre,
        realisateur,
        annee_sortie
    };

    films.push(film);
    res.setHeader("x-response-realisateur", req.header("x-request-realisateur") || "N/A");
    res.status(201).send("Le film a été ajouté avec succès.");
});

// Route PUT pour modifier un film existant
app.put("/films/:id", function (req, res) {
    const id = parseInt(req.params.id);
    const index = films.findIndex(f => f.id === id);

    if (index === -1) {
        return res.status(404).send("Le film n'existe pas.");
    }

    films[index].titre = req.body.titre || films[index].titre;
    films[index].realisateur = req.body.realisateur || films[index].realisateur;
    films[index].annee_sortie = req.body.annee_sortie || films[index].annee_sortie;

    res.send("Le film a été modifié avec succès !");
});

// Route DELETE pour supprimer tous les films
app.delete("/films", function (req, res) {
    films.length = 0;
    res.send("Tous les films ont été supprimés avec succès.");
});

// Route DELETE pour supprimer un film par ID
app.delete("/films/:id", function (req, res) {
    const id = parseInt(req.params.id);
    const index = films.findIndex(f => f.id === id);

    if (index === -1) {
        return res.status(404).send("Le film à supprimer n'existe pas.");
    }

    films.splice(index, 1);
    res.send("Film supprimé avec succès.");
});

// Démarrage du serveur
app.listen(4000, function () {
    console.log("Server running on port 4000");
});
