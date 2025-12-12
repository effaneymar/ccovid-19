let pourcentage=0;
let fiervre=prompt("avez vous de la fièvre? (oui/non)");
if (fiervre==="oui") pourcentage += 20
let toux=prompt("avez vous de la toux? (oui/non)");
if (toux==="oui") pourcentage += 20
let diarhé=prompt("avez vous de la diarhé? (oui/non)");
if (diarhé==="oui") pourcentage += 20
let maux_de_tete=prompt("avez vous des maux de tête? (oui/non)");
if (maux_de_tete==="oui") pourcentage += 20
alert("votre pourcentage de chance d'être atteint du covid-19 est de " + pourcentage + "%");