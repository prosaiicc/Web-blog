// Create the server 
import express from "express";
import bodyParser from "body-parser";


const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended: true}));

// Post storage
var posts = [];

// Main route
app.get("/", (req,res)=> {
    res.render("index.ejs", {posts : posts});
});

// Post feature
app.post("/submit", (req, res)=>{
    const newPost = {
        id: Date.now(),
        title: req.body.title,
        content: req.body.content,
    };

    posts.push(newPost);
    res.redirect("/");
});

// Delete Feature
app.post("/delete", (req, res)=>{
    const id = req.body.postId;
    posts = posts.filter(post => post.id != id);
    res.redirect("/");
});

// Edit feature
app.get("/edit/:id", (req, res)=>{
    const id = req.params.id;
    const postToEdit = posts.find(post => post.id == id);
    if (postToEdit){
        res.render("edit.ejs", { post : postToEdit});
    }
    else {
        res.redirect("/");
    }
    
});

// Update Feature
app.post("/update/:id", (req,res)=>{
    const id = req.params.id;
    const index = posts.findIndex(post => post.id == id);
    if (index !== -1){
        posts[index] = {
            id : parseInt(id),
            title : req.body.title,
            content : req.body.content,
        };}
    res.redirect("/");
});







app.listen(port, ()=> {
    console.log(`Server is running on port ${port}.`)
});

