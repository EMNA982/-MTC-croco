//import app.js file
const app= require("./backend/valid");
//mettre notre serveur express a l'ecoute 
app.listen(4000,() => {
    console.log("server is listening on port 4000 ...");
}); 
