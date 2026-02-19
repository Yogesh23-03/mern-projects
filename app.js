const express=require('express')
const app=express()
const db=require('./config/mongooseConnection')
const User=require('./models/userModel')
const Owner=require('./models/ownerModel')
const Product=require('./models/productModel')
const cookieParser=require('cookie-parser')
const path=require('path')
const userRouter=require('./routes/userRouter')
const ownerRouter=require('./routes/ownerRouter')
const productsRouter=require('./routes/productsRouter')



app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())
app.use(express.static(path.join(__dirname,'public')))

app.set('view engine','ejs')

app.use('/user',userRouter)
app.use('/owner',ownerRouter)
app.use('/products',productsRouter)


app.get('/',(req,res)=>{
    res.render('index')
})
app.get('/login',(req,res)=>{
    res.render('login')
})
app.get('/cart',(req,res)=>{
    res.render('cart')
})

app.get('/createoredit',(req,res)=>{
    res.render('createoredit')
})
app.get('/admin',(req,res)=>{
    res.render('admin')
})



app.listen(3000);