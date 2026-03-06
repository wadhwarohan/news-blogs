const commentModel = require('../models/Comment')

const allComments = async (req,res,next) => {
    try{
        const comments = await commentModel.find()
                                        .populate('article','title')
                                        .sort({createdAt: -1});
        // res.json(comments)
        res.render('admin/comments',{comments})
    }catch(error){
        next(createError('Error fetching comments',500))
    }
}
const updateCommentStatus = async (req,res,next)=>{
    try{
        const comment = await commentModel.findByIdAndUpdate(req.params.id,{status:req.body.status})
        if(!comment){
            return next(createError('Comment not Found',404))
        }
        res.json({success:true})
    }catch(error)
    {
        next(createError('Error updating comment status',500))
    }
}
const deleteComment = async (req,res,next)=>{
    try{
        const comment = await commentModel.findByIdAndDelete(req.params.id)
        if(!comment){
            return next(createError('Comment not Found',404))
        }
        res.json({success:true})
    }catch(error){
        next(createError('Error Deleting comment',500))
    }
}


module.exports = {
    allComments,
    updateCommentStatus,
    deleteComment
}