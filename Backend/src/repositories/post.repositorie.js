class PostRepository{

    #posts = [];

    get(){
        return this.#posts;
    }

    create(post){
        this.#posts.push(post);

        return post;
    }

    getById(id){
        return this.#posts.find(post => post.getID() === id) || null
    }

    update(post){
        const index= this.#posts.findIndex(
            (_post) => _post.getID() === post.getID()
        );

        this.#posts[index] = post;
        return post;
    }
}

module.exports = PostRepository;