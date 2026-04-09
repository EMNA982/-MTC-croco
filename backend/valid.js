 //import express module
 const express = require("express");
 
 //import body parser module
 const bodyParser = require("body-parser");
 
 
 //import bcrypt module 
 const bcrypt = require("bcrypt");
 
 //create express app
 const app = express();
 
 //configuration de l'application
 app.use(bodyParser.json());
 app.use(bodyParser.urlencoded({ extended: true }));


constplats=[
    {id: 1, nom: "Pizza Margherita", prix: 10},
    {id: 2, nom: "Burger Maison", prix: 8},
    {id: 3, nom: "Pates Carbonara", prix: 12}
];



constusers=[
  {id:1,nom:"Ali",tel:24600900},
  {id:2,nom:"Mohamed",tel:23129129},
  {id:3,nom:"Karim",tel:25123123}
  ];

constorders=[
    {id:1,userId:2,platId:1},
    {id:2,userId:3,platId:3},
    {id:3,userId:1,platId:1}
  ];

//business Logic :Get All Plats
app.get("/plats", (req, res) => {
    res.json({ T: constplats });

});
//business Logic : Get Plat by ID
app.get("/plats/:id", (req, res) => {
    //get id from path
    let platId = req.params.id;
    //search object by ID
    let foundPlat = constplats.find((obj) => obj.id == platId);
    //return response
    res.json({ plat: foundPlat });
  });
//business Logic : Search Plats BY nom or prix 
app.get("/plats/nom/:nom", (req, res) => {
    //search object by nom
    let findPlat = constplats.filter((obj) => obj.nom == req.params.nom);
    //return response
    res.json({ plat: findPlat });
  });
app.get("/plats/prix/:prix", (req, res) => {
    
    
    //search object by prix
  let findPlat = constplats.filter((obj) => obj.prix == req.params.prix);
      
    
    //return response
    res.json({ plat: findPlat });
  });

// business Logic :delete all plats

app.delete("/plats", (req, res) => {
  constplats=[];
  res.json({ plat: constplats });

});


//business logic :delete plats by id
app.delete("/plats/:id", (req, res) => {
  //get id from path
  let PlatsID = req.params.id;
  //search plats position /index by id
  let position = constplats.findIndex((obj) => obj.id == PlatsID);
  if (position == -1) {
    res.json({ msg: "plats  not deleted" });
  } else {
    //delete
    constplats.splice(position, 1);
    //send response
    res.json({ msg: "plats deleted" });
  }
});
//business logic : Edit Plats price 
app.put("/plats", (req, res) => {
  //get object from request
  let platObj = req.body;
  //get nom from object
  let platsNom = platObj.nom;
  
  //search object by prix
  let isPlatFound = false;
  for (let i = 0; i < constplats.length; i++) {
    if (constplats[i].nom == platsNom) {
      constplats[i] = platObj;
      isPlatFound = true;
      break;
    }
  }
  //send response
  if (isPlatFound) {
    res.json({ msg: "updated with success" });
  } else {
    res.json({ msg: "Plat Not found" });
  }
});
//business logic :add plats
app.post("/plats", (req, res) => {
  //get object from request
  let platObj = req.body;
  //add object to constplats (DB)
  constplats.push(platObj);
  //return response
  res.json({ msg: "Added with success" });
});



//business Logic : Search user BY tel
app.get("/users/:tel", (req, res) => {
  //get tel from path
  let usertel = req.params.tel;
  //search object by tel
  let founduser = constusers.find((obj) => obj.tel == usertel);
  //return response
  res.json({ match: founduser });
}); 

//business Logic :Get All users
app.get("/users", (req, res) => {
  res.json({ T: constusers });

});


//business logic :delete user by name
app.delete("/users/:nom", (req, res) => {
  //get nom from path
  let usernom = req.params.nom;
  //search user position /index by nom
  let position = constusers.findIndex((obj) => obj.nom == usernom);
  if (position == -1) {
    res.json({ msg: "user  not deleted" });
  } else {
    //delete
    constusers.splice(position, 1);
    //send response
    res.json({ msg: "user deleted" });
  }
});
//business logic :add user
app.post("/users", (req, res) => {
  //get object from request
  let userObj = req.body;
  //add object to constusers (DB)
  constusers.push(userObj);
  //return response
  res.json({ msg: "Added with success" });
});



//business logic : get all orders with all information
app.get("/orders", (req, res) => {
  let foundorders = [];
  for (let i = 0; i < constorders.length; i++) {
    const order = constorders[i];

    let user = constusers.find((obj) => obj.id == order.userId);
    let plat = constplats.find((obj) => obj.id == order.platId); 

    foundorders.push({
      id: order.id,
      user: user,
      plat: plat,
    });
  }

  res.json({ orders: foundorders });
});


//business logic : get all orders by userId
app.get("/orders/userid/:userId",(req,res)=>{
  //search object by nom
  let findorders = constorders.filter((obj) => obj.userId == req.params.userId);
  //return response
  res.json({ plat: findorders });
});



//business logic :get the sum of all orders with the same platId 
app.get("/orders/prix",(req,res)=>{
  let sumByPlatId = {};

  for (let order of constorders) {
    let Id = order.platId;
    let plat = constplats.find((obj) => obj.id == Id);
    let prix=plat.prix;

    if (sumByPlatId[Id]) {
      sumByPlatId[Id] += prix;
    } else {
      sumByPlatId[Id] = prix;
    }
  }

  res.json({ plat: sumByPlatId });
});

 
//make app exportable
module.exports = app;
