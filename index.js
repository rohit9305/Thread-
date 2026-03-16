const express=require("express");
const app=express();

const port=1010;
const{ v4 :uuidv4 } =require('uuid');

uuidv4(); // ⇨ '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'

const path=require("path");
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

const methodoverride=require("method-override");
app.use(methodoverride("_method"));

let posts=[{
    id:uuidv4(),
    username:"rohit",
    content:"rohit is a good coder"
},
{  id:uuidv4(),
    username:"Shivam",
    content:"Shivam is a going to manali"
},
{   id:uuidv4(),
    username:"manav",
    content:"manav is joining google "
}];
app.get("/",(req,res)=>{
    res.render("index.ejs",{posts});
});

app.listen(port,()=>{

    console.log(`Server is running on the port ${port}`);
});
app.get("/posts", (req, res)=>{
    
    res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
    res.render("new.ejs");   // new.ejs file should exist inside views
});

app.post("/posts", (req, res)=>{
 let { username, content}=req.body;
 let id=uuidv4();
 posts.push({ id,username,content});
 res.redirect("/posts");
});

app.get("/posts/:id", (req, res)=>{
    let{id}=req.params;
    let post=posts.find((p) => id===p.id);
    res.render("show.ejs", { posts: post });
})

app.patch("/posts/:id/", (req,res)=> {
    let{id}=req.params;
    const newcontent=req.body.content;
    let post=posts.find((p)=> id===p.id);
    post.content=newcontent;
    res.redirect("/posts");

});

app.get("/posts/:id/edit", (req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=> id===p.id);
    res.render("edit.ejs", {posts:post});


});
app.delete("/posts/:id", (req,res)=>{
    let {id}=req.params;
    posts=posts.filter((p)=> p.id !== id);
    res.redirect("/posts");
});