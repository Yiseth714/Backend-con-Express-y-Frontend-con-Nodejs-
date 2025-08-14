//logica del crud

const crypto = require('crypto')
const PostRepository= require('../repositories/post.repositorie')
const Post = require('../models/posts')

const {title}= require('process');
const { post } = require('../router/posts.router');

class PostService {

    posts= [];
    #repository;

    constructor(){
        this.#repository = new PostRepository();
    }

    get(){
        const posts = this.#repository.get(); //posts es igual al repositorio local de la clase
        return posts.map(post => post.getValues());
    }


    create(title,content){
        const id= crypto.randomUUID();
        const post = new Post(id, title, content)

        const createPost= this.#repository.create(post);

        return createPost.getValues();
    }

    update(id, title, content){
        const post = this.#repository.getById(id);

        if(!post){
            return null;
        }
        post.setTitle(title);
        post.setContent(content);

        const updatePost= this.#repository.update(post);
        
        return updatePost.getValues();
    }

    delete(id){
        const index= this.posts.findIndex((post)=>post.id===id)
        if(index ===-1){
            return null;
        }
        const deletePost= this.posts[index]

        return this.posts.splice(index),1;
    }

getById(id) {
    const getByIdPost = this.#repository.getById(post => post.id === id);

    if (!getByIdPost) { 
        return null;
    }

    return getByIdPost.getValues ? getByIdPost.getValues() : getByIdPost;
}

}

module.exports = PostService;