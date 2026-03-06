const categoryModel = require('../models/Category')

const allCategory = async (req,res) => { 
    const categories = await categoryModel.find()
    res.render('admin/categories',{categories})
    
}
const addCategoryPage = async (req,res) => {
    res.render('admin/categories/create')
}
const addCategory = async (req,res) => {
    try{
        console.log(req.body);
        await categoryModel.create(req.body)
        console.log("Done..........")
        res.redirect('/admin/category')
    }catch(err)
    {
        console.log(err)
        res.status(400).send(err)
    }
}
const updateCategoryPage = async (req,res) => {
    const id = req.params.id
    try{
        const category = await categoryModel.findById(id)
        if(!category)
            return res.status(404).send("Category Not found")
        res.render('admin/categories/update',{category})
    }catch(err){
        res.status(400).send(err)
    }
    
}
const updateCategory = async (req,res) => {
    const id = req.params.id
    try{
        const category = await categoryModel.findByIdAndUpdate(id,req.body)
        if(!category)
            return res.status(404).send("Category Not found")
        res.redirect('/admin/category')
    }catch(err){
        res.status(400).send(err)
    }
}
const deleteCategory = async (req,res) => {
    const id = req.params.id
    try{
        const category = await categoryModel.findByIdAndDelete(id)
        if(!category)
            return res.status(404).send("Category Not found")
        res.json({success:true})
    }catch(err){
        res.status(400).send(err)
    }
}

module.exports = {
    allCategory,
    addCategoryPage,
    addCategory,
    updateCategoryPage,
    updateCategory,
    deleteCategory
}