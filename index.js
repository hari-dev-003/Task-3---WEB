const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let myProfile = [{
    name: "John Doe",
    age: 25,
    occupation: "Software Developer",
    hobbies: ["coding", "reading", "gaming"]
},
]


app.get('/',(_req,res)=>{
    res.send("Welcome to my profile API");
});

app.get('/myprofile',(req,res)=>{
    res.json(myProfile);
})

app.post('/myprofile',(req,res)=>{
    const newProfile = req.body;
    myProfile.push(newProfile);
    res.json(myProfile);
})

app.delete('/myprofile/:name',(req,res)=>{
    const name = req.params.name;
    myProfile = myProfile.filter(profile => profile.name !==name);
    res.json(myProfile);
})

app.put('/myProfile/:name',(req,res)=>{
    const name = req.params.name;
    const updatedProfile = req.body;
    myProfile = myProfile.map(profile => {
        if(profile.name === name){
            return {...profile, ...updatedProfile};
        }
        return profile;
    });
    res.json(myProfile);
})

app.listen(3000,(req,res)=>{
    console.log("Server is running on port 3000");
});

