const express = require('express')
const router =  express.Router()

const siteController = require('../controllers/siteController')
const loadCommonData = require('../middleware/loadCommonData')

router.use(loadCommonData)
router.get('/',siteController.index)
router.get("/category/:name",siteController.articleByCategories);
router.get("/single/:id",siteController.singleArticle);
router.get("/search",siteController.search);
router.get("/author/:name",siteController.author);
router.post("/single/:id/comment",siteController.addComment);

router.use((req,res,next)=>{
    res.status(404).render('404',{
        message:'Page Not Found'
    })
})

module.exports = router;
