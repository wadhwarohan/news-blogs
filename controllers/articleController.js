const categoryModel = require('../models/Category')
const newsModel = require('../models/News')
const userModel = require('../models/User')
const fs = require('fs')
const path = require('path')

const allArticle = async (req,res) => {
    try{
        const articles = await newsModel.find()
                                        .populate('category','name')
                                        .populate('author','fullname')
    res.render('admin/articles',{articles})
    }catch(err)
    {
        res.status(500).send("Server Error")
    }
}
const addArticlePage = async (req,res) => {
    const categories = await categoryModel.find()
    res.render('admin/articles/create',{categories})
}
const addArticle = async (req,res) => {
    try{
    const {title,content,category} = req.body
    const article = new newsModel({
        title,
        content,
        category,
        author:req.id,
        image:req.file.filename
    })
    await article.save()
    res.redirect('/admin/article')
    }catch(err){
        console.log(err)
        res.status(500).send("Article Not Saved")
    }
}


const updateArticlePage = async (req,res) => {
    const id = req.params.id
    try{
        const article = await newsModel.findById(id)
                                        .populate('category','name')
                                        .populate('author','fullname')
        if(!article)
            return res.status(500).send("Article Not Found")
        const categories = await categoryModel.find()
        res.render('admin/articles/update',{article,categories})
    }catch(err)
    {
        res.status(500).send("Server Error")
    }
    res.render('admin/articles/update')
}
const updateArticle = async (req,res) => {
    const id = req.params.id
    try{
        const {title,content,category} = req.body
        const article = await newsModel.findById(id)
        if(!article)
            return res.status(400).send("Article Not Found")
        article.title = title;
        article.content = content;
        article.category = category;
        if(req.file){
            article.image = req.file.filename;
        }
        await article.save()
        res.redirect('/admin/article')
    }catch(err)
    {
        console.error(err)
        res.status(500).send('Server Error')
    }
}


const deleteArticle = async (req,res) => {
    const id = req.params.id

    try{
        const article = await newsModel.findByIdAndDelete(id)
        if(!article)
            return res.status(404).send('Article Not Found')
        const imagePath = path.join(__dirname,'../public/uploads',article.image)
        fs.unlinkSync(imagePath)

        await article.deleteOne()
        res.json({success:true})
    }catch(err)
    {
    res.status(500).send('Server Error')
}
}

module.exports = {
    allArticle,
    addArticlePage,
    addArticle,
    updateArticlePage,
    updateArticle,
    deleteArticle
}