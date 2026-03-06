const express = require('express')
const router = express.Router();

const articleController = require('../controllers/articleController')
const categoryController = require('../controllers/categoryController')
const commentController = require('../controllers/commentController')
const UserController = require('../controllers/userController')
const isLoggedIn = require('../middleware/isLoggedin')
const upload = require('../middleware/multer')

//Login Routes
router.get('/',UserController.loginPage)
router.post('/index',UserController.adminLogin)
router.get('/logout',UserController.logout)
router.get('/dashboard',isLoggedIn,UserController.dashboard)
router.get('/settings',isLoggedIn,UserController.settings)
router.post('/save-settings',isLoggedIn,upload.single('website_logo'),UserController.saveSettings)

//User CRUD Routes
router.get("/user",isLoggedIn, UserController.allUser);
router.get("/add-user",isLoggedIn,UserController.addUserPage);
router.post("/add-user",isLoggedIn, UserController.addUser);
router.get("/update-user/:id",isLoggedIn, UserController.updateUserPage);
router.post("/update-user/:id",isLoggedIn, UserController.updateUser);
router.delete("/delete-user/:id", UserController.deleteUser);

//Category CRUD Routes
router.get('/category',isLoggedIn,categoryController.allCategory)
router.get('/add-category',isLoggedIn,categoryController.addCategoryPage)
router.post('/add-category',isLoggedIn,categoryController.addCategory)
router.get('/update-category/:id',isLoggedIn,categoryController.updateCategoryPage)
router.post('/update-category/:id',isLoggedIn,categoryController.updateCategory)
router.delete('/delete-category/:id',isLoggedIn,categoryController.deleteCategory)

//Article CRUD Routes
router.get('/article',isLoggedIn,articleController.allArticle)
router.get('/add-article',isLoggedIn,articleController.addArticlePage)
router.post('/add-article',isLoggedIn,upload.single('image'),articleController.addArticle)
router.get('/update-article/:id',isLoggedIn,articleController.updateArticlePage)
router.post('/update-article/:id',isLoggedIn,upload.single('image'),articleController.updateArticle)
router.delete('/delete-article/:id',isLoggedIn,articleController.deleteArticle)

// comment Routes
router.get('/comments',isLoggedIn,commentController.allComments)
router.put('/update-comment-status/:id', isLoggedIn, commentController.updateCommentStatus)
router.delete('/delete-comment/:id', isLoggedIn, commentController.deleteComment)

module.exports = router