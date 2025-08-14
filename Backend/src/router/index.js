const {Router} = require ('express'); //desestructuracion del router
const postRouter= require('./posts.router') 
const router = Router();

function setupRoutes(app){
    app.use('/api', router, (req, res) => {
        return res.status(404).json({ message: "Route not found"});
    })
    router.use('/posts', postRouter)
    
}

module.exports= setupRoutes;