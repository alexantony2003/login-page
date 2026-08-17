const express=require('express')
const router = express.Router()
const username= "admin"
const password= "admin123"

router.get('/',(req,res) =>{
    if(req.session.user){
        res.render('home')
    }else
    {
        if(req.session.passwordwrong){
            res.render('login',{msg:"Invalid Credentials"})
            req.session.passwordwrong =false
        }else
        {
            res.render('login') 
        }
             
        }

})

router.post('/verify',(req,res)=>{
    console.log(req.body);
    if(req.body.username === username && req.body.password === password){

        req.session.user =req.body.username
        res.redirect('/home')
}
    else{
        req.session.passwordwrong=true
        res.redirect('/')
    }
})


router.get('/home',(req,res)=>{
    if(req.session.user){
        res.render('home')
    }else
    {
        if(req.session.passwordwrong){
            req.session.passwordwrong =false
             res.render('login',{msg:"Invalid Credentials"})
        }else
        {
            res.render('login')
        }
         
    }
})



router.get('/logout',(req,res)=>{
    req.session.destroy()
    res.render('login',{msg:"logged out"})
})

module.exports= router