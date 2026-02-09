const express=require('express');
const app=express();
const path=require('path');
const usermodel=require('./models/user');
app.set('view engine','ejs');//npm install ejs
app.use(express.json());
app.use(express.urlencoded({extended:true}) );
app.use(express.static(path.join(__dirname,'public')));



app.get('/',async(req,res)=>{
   
    res.render("index");
})
app.get('/read',async(req,res)=>{
    let usersname=await usermodel.find();
    res.render("read",{users:usersname});
})
app.get('/delete/:id',async(req,res)=>{
    await usermodel.findOneAndDelete({_id:req.params.id});
    res.redirect('/read');
})
app.get('/edit/:id',async(req,res)=>{
    let user=await usermodel.findOne({_id:req.params.id});
    res.render("edit",{user:user});
})
app.post('/update/:id',async(req,res)=>{
  const user=await usermodel.findOneAndUpdate({_id:req.params.id},{
        image:req.body.image,
        email:req.body.email,
        name:req.body.name
    },{new:true})
    res.redirect('/read');
})
app.post('/create',async(req,res)=>{
    await usermodel.create({
        image:req.body.image,
        email:req.body.email,
        name:req.body.name
    })
    res.redirect('/read');
    
})

app.listen(3000)