const prompt = require("prompt-sync")();
let BiblioLivers = [];
let idLivre = 1;
function AfficherUnLivre(){
    let chercheTitre;
        do {
        chercheTitre = prompt("Entrez le Titre de livre : ");
        chercheTitre = chercheTitre.trim();
        if(chercheTitre == ""){
            console.log("le titre peut pas étre vide !!")
        }
         }while(ajouter.Titre == "")
       let k = BiblioLivers.filter((task)=>task.Titre===chercheTitre)[0]
       if(k == []){
        console.log("le livre portent le titre : ",chercheTitre," n'éxiste pas");
       }else{
        console.log("les information du ")
       }

}
function ajoutLivres(){
    let x ;
    do {
        if(x != Number(x) || x == 0 || x == ""){
            console.log("(Il doit étre un NOMBRE non NULL !!!)")
        }
    x = prompt("Entrez le nomber des livres que vous vouler ajouter : ");
     }while(x != Number(x) || x == 0 || x == "")
    const ajouter = {}
    let dispo
    for(let i=0;i<x;i++){
        ajouter.Id_livre = idLivre;
        do {
        ajouter.Titre = prompt("Entrez le Titre de livre : ");
        ajouter.Titre = ajouter.Titre.trim();
        if(ajouter.Titre == ""){
            console.log("le titre peut pas étre vide !!")
        }
         }while(ajouter.Titre == "")
        do{
        ajouter.Auteur = prompt("Entrez le Nom de l'auteur du ",ajouter.Titre," : ");
        ajouter.Auteur = ajouter.Auteur.trim();
         if(ajouter.Titre == ""){
            console.log("le nom de l'auteur peut pas étre vide !!")
        }
        }while(ajouter.Auteur == "")
        do{
        ajouter.Année = +prompt("Entrez la date de publication du ",ajouter.Titre," : ");
        }while(ajouter.Année != Number(ajouter.Année) || ajouter.Année == "")
        
        do{
            dispo = prompt("Le livre ",ajouter.Titre,"est-il disponible ? (Oui/Non) : ");
            dispo = dispo.trim();
        }while(dispo.toLowerCase() != "oui" || dispo.toLowerCase() != "non")
       
        ajouter.Disponible = dispo;
        console.log("Le livre du Titre ",ajouter.Titre," est jouter avec succés! (son id est :",idLivre,")");
        BiblioLivers.push(ajouter);
        idLivre++;
    }
}
function AfficherLivers(){
    if(BiblioLivers.length == 0){
         return "Il n'y a pas de livres dans la Bibliothèque !";
    }else {
        for(let i=0;i<BiblioLivers.length;i++){
         console.log(BiblioLivers[i]);
         console.log("========================================");
        }
     }
}
function trieTitre(Tableau){
    let trie;
    do{
        trie = prompt("Comment souhaitez-vous que le tri soit effectué ? ((1:ascendant/2:descendant) :");
        trie = trie.toLowerCase;
    }while(trie != "ascendant" || trie != "descendant" || trie != 1 || trie != 2)
        if(trie === "ascendant" || trie == 1){
            Tableau.sort((a,b)=> a.Titre.localeCompare(b.Titre));
        }else if(trie === "descendant" ||trie == 2){
             Tableau.sort((a,b)=> b.Titre.localeCompare(a.Titre));
        }
    return Tableau;
}
function trieannee(Tableau){
    let trie;
    do{
        trie = prompt("Comment souhaitez-vous que le tri soit effectué ? ((1:ascendant/2:descendant) :");
        trie = trie.toLowerCase;
    }while(trie != "ascendant" || trie != "descendant" || trie != 1 || trie != 2)
        if(trie === "ascendant" || trie == 1){
            Tableau.sort((a,b)=> a.Année - b.Année);
        }else if(trie === "descendant" ||trie == 2){
             Tableau.sort((a,b)=> b.Année - a.Année);
        }
    return Tableau;
}
function LivresDisponibles(){
    for(let i=0;i<BiblioLivers.length;i++){
        if(BiblioLivers[i].Disponible === "oui"){
            console.log(BiblioLivers[i]);
            console.log("============================");
        }
    }
}
function RechercheLivres(){
    let k;
    let searchid = 1;
 do{
     while(searchid != Number(searchid)){
        console.log("(")
     }
    searchid = prompt("Entrez le titre du livre que vous cherche(0 : Quitter) :  ");
    
    k = BiblioLivers.filter((task)=>task.Id_livre===searchid)[0]
        if(k != null || searchid != 0){
    console.log("le livre qui a cet titre est : ");
    console.log(k);
     }else if( searchid != Number(searchid) || searchid != 0){
            console.log("le livre d'id  ",searchid," n'existe pas !!!");
    }
    }while(searchid != 0)
}
//===============================================================
//                Gestion des abonnés
//===========================================================
let personsAbonnes = [];
let peopleid = 1;
function ajouternewAbonnee(){
    const newperson = {}
    newperson.ID = peopleid;
    let vide;
    do{
        newperson.Nom = prompt("Entrez le Nom du nouveau souscripteur : ");
        vide = newperson.Nom == ""? "(le nom peut pas etre vide !!!)":   
        console.log(vide);
    }while(newperson.Nom == "")
     do{
        newperson.PreNom = prompt("Entrez le Prenom du nouveau souscripteur : ");
        vide = newperson.PreNom == ""? "(le prenom peut pas etre vide !!!)":   
        console.log(vide);
    }while(newperson.PreNomom == "")
     do{
        newperson.Email = prompt("Entrez le Nom du nouveau souscripteur : ");
        vide = newperson.Email == ""? "(le nom peut pas etre vide !!!)":   
        console.log(vide);
        vide = newperson.Email.includes("@")?  null:"(le nom peut pas etre vide !!!)";
        console.log(vide);
    }while(newperson.Email == "" || !newperson.Email.includes("@"))
        personsAbonnes.push(newperson);
        peopleid++;
        return "la nouvelle souscription a etait ajoute avec succee !"

}
function AfficherAbonnés(){
    if(personsAbonnes.length == 0){
        return "Il n'y a pas d'abonnés";
    }else{
        return personsAbonnes;
    }
}
//============================================
//                Gestion des emprunts
//============================================
let EmprunstsTotal = [];

function EnregistrerEmprunt(){
    const newEmprunt = {}
    let verifi1;
    let verifi2;
    do{
    newEmprunt.LivreEmprunté = prompt("Entrez le nom du livre emprunté : ");
    }while(newEmprunt.LivreEmprunté == "")
    newEmprunt.LivreEmprunté.toLowerCase;
    verifi1 =  BiblioLivers.filter((task)=>task.Titre.toLowerCase===newEmprunt.LivreEmprunté)[0]
    if(verifi1 == null){
        console.log("Le livre portant le titre",newEmprunt.LivreEmprunté,"n'existe pas")
    }else if (verifi1.Disponible == "non"){
         console.log("Le livre portant le titre",newEmprunt.LivreEmprunté,"n'est pas Disponible")
    }else{
        do{
        newEmprunt.IDEmprunté = prompt("Entrez l'ID de la personne qui a emprunté le livre : ");
        }while(newEmprunt.IDEmprunté == "" || newEmprunt.IDEmprunté == Number(newEmprunt.IDEmprunté))
        verifi2 = personsAbonnes.filter((task)=>task.ID===newEmprunt.IDEmprunté)[0]
        if(verifi2 == null){
            console.log("La person d'id ",IDEmprunté," n'exist pas")
        }else{
            newEmprunt.LivreEmprunté = verifi1;
            newEmprunt.IDEmprunté = verifi2;
            EmprunstsTotal.push(newEmprunt);
            BiblioLivers[BiblioLivers.indexOf(verifi1)].Disponible = "non";
            console.log("Il a été rapporté que",verifi2.Nom," ",verifi2.PreNom,"a emprunté le livre (",verifi1.Titre,") avec succès !");
        }
    }
}
function EnregistrerRetour(){
    let retour ;
    let verifi1;
    let verifi2;
    do{
        retour = prompt("Entrez le nom du livre retourné : ");
    }while(retour == "")
        retour.toLowerCase();
    verifi1 =  EmprunstsTotal.filter((task)=>task.LivreEmprunté.Titre.toLowerCase()===retour)[0]
    verifi2 = BiblioLivers.filter((task)=>task.Titre.toLowerCase===retour)[0]
    if(verifi2 == null ){
        console.log("le livre de titre ",retour,"n'exist pas");
    }else if(verifi2 != null && verifi1 == null){
         console.log("le livre de titre ",retour,"a été emprunté");
    }else if(verifi2 == null && verifi1 == null){
         BiblioLivers[BiblioLivers.indexOf(verifi2)].Disponible = "oui";
        EmprunstsTotal.splice(EmprunstsTotal.indexOf(verifi1),1);
        console.log( BiblioLivers[BiblioLivers.indexOf(verifi2)]);

    }
}
function AfficherLivresEmpruntés(){
    if(EmprunstsTotal.length == null){
        console.log("Pas de livres empruntés")
    }else{
        for(let i=0 ;i<EmprunstsTotal.length;i++){
            console.log(EmprunstsTotal[i]);
            console.log("////////////////////////////////////////////////////////////::");
        }
    }
}
let condition = true;
let choixUtilisateur = 1;
do{
    console.log("=========Menu Principale===========");
    console.log("1 : Introduire un livre");
    console.log("2 : Ajouter plusieurs livres");
    console.log("3 : Opérations sur les livers");
    console.log("          -Afficher tous les livres");
    console.log("          -Trier les livres par titre(ascendant/descendant)");
    console.log("          -Trier les livres par année de publication(ascendant/descendant)");
    console.log("          -Afficher uniquement les livres disponibles");
    console.log("          -Rechercher un livre par ID_livre");
    console.log("4 : Gestion des abonnée");
    console.log("          -Ajouter un abonnée");
    console.log("          -Afficher tous les abonnés");
    console.log("5 : Gestion des emprunts");
    console.log("          -Enregistrer un emprunt");
    console.log("          -Enregistrer un retour");
    console.log("          -Afficher les livres empruntés");
    console.log("6 : Quitter");
    do{
        if(choixUtilisateur != Number(choixUtilisateur) || choixUtilisateur>6){
            console.log("(Il doit étre un NOMBRE entre 1 et 6)")
        }
        choixUtilisateur = prompt("Entrez le nombre qui correspond a l'operation que vous souhaitez effectuer :")
    }while( choixUtilisateur != Number(choixUtilisateur) || choixUtilisateur>6)
        if(choixUtilisateur == 1){
            
        }else if(choixUtilisateur == 2){
            ajoutLivres();
        }else if(choixUtilisateur == 3){

            console.log("1 : Afficher tous les livres");
            console.log("2 : Trier les livres par titre(ascendant/descendant)");
            console.log("3 : Trier les livres par année de publication(ascendant/descendant)");
            console.log("4 : Afficher uniquement les livres disponibles");
            console.log("5 : Rechercher un livre par ID_livre");
            console.log("0 : Retour au menu principale")
            do{
        if(choixUtilisateur != Number(choixUtilisateur) || choixUtilisateur>7){
            console.log("(Il doit étre un NOMBRE entre 1 et 5)")
        }
        choixUtilisateur = prompt("Entrez le nombre qui correspond a l'operation que vous souhaitez effectuer :")
    }while( choixUtilisateur != Number(choixUtilisateur) || choixUtilisateur>6)
        switch(choixUtilisateur){
            case 0 :
                break;
            case 1 :
                AfficherLivers();
                break;
            case 2 :
                trieTitre();
                break;
            case 3 :
                trieannee();
                break;
            case 4 :
                LivresDisponibles();
                break;
            case 5 :
                RechercheLivres();
                break;
            default :
            break
        }
        }else if(choixUtilisateur == 4){
            console.log("1 : Ajouter un abonnée");
            console.log("2 : Afficher tous les abonnés");
            do{
        if(choixUtilisateur != Number(choixUtilisateur) || choixUtilisateur>7){
            console.log("(Il doit étre un NOMBRE (1 ou 2))")
        }
        choixUtilisateur = prompt("Entrez le nombre qui correspond a l'operation que vous souhaitez effectuer :")
    }while( choixUtilisateur != 1 || choixUtilisateur != 2)
        if(choixUtilisateur == 1){
            ajouternewAbonnee();
        }else if(choixUtilisateur == 2){
            AfficherAbonnés();
        }

        }else if(choixUtilisateur == 5){
            choixUtilisateur = 1;
            console.log("1 : Enregistrer un emprunt");
            console.log("2 : Enregistrer un retour");
            console.log("3 : Afficher les livres empruntés");
             do{
        if(choixUtilisateur != Number(choixUtilisateur) || choixUtilisateur>3){
            console.log("(Il doit étre un NOMBRE entre 1 et 3)")
        }
        choixUtilisateur = prompt("Entrez le nombre qui correspond a l'operation que vous souhaitez effectuer :")
    }while( choixUtilisateur != 1 || choixUtilisateur != 2 || choixUtilisateur != 3 || choixUtilisateur != 0)
        switch(choixUtilisateur){
            case 1 :
                EnregistrerEmprunt();
                break;
            case 2 :
                EnregistrerRetour();
                break;
            case 3 :
                AfficherLivresEmpruntés();
                break;
            case 0 :
                break;
        }
            

        }else if(choixUtilisateur == 6){
            condition = false;

        }
}while(condition)