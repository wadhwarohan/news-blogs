const express = require('express')
const app = express()
const mongoose = require('mongoose')
const path = require('path')
const expressLayouts = require('express-ejs-layouts')
const cookieParser = require('cookie-parser')
const minifyHTML = require('express-minify-html-terser')
const flash  = require('connect-flash')
const compression = require('compression')
require('dotenv').config()

//middleware
app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(express.static(path.join(__dirname,'public')))
app.use(cookieParser());

app.use(expressLayouts)
app.set('layout','layout')
app.use(compression())
app.use(minifyHTML({
    override:      true,
    exception_url: false,
    htmlMinifier: {
        removeComments:            true,
        collapseWhitespace:        true,
        collapseBooleanAttributes: true,
        removeAttributeQuotes:     true,
        removeEmptyAttributes:     true,
        minifyJS:                  true
    }
}));

//view Engine
app.set('view engine','ejs')

//database connection
mongoose.connect(process.env.MONGODB_URI)

//Routes
app.use('/admin',(req,res,next)=>{
    res.locals.layout = 'admin/layout';
    next()
})

app.use('/admin',require('./routes/admin'))

app.use('/',require('./routes/frontend'))

app.listen(3000,()=>{
    console.log("Connection Successfully...")
})