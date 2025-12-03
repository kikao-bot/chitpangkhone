const sql = require("./db.js");

//constructor
const Blog = function (blog) {
    this.blog_user = blog.user_name;
    this.blog_posts = blog.posts;
};

//fetch all data
Blog.getAll = result => {
    sql.query("Select * from blog_user", (err, res) => {
        if (err) {
            console.log ("Error: ", err);
            result(null, err);
            return;
        }
        
        console.log("Blog: ", res);
        result(null, res)
    });
};

module.exports = Blog;