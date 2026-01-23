module.exports = app => {
    const user = require ("../controllers/user.controller");
    // /user is used to register new user with email and password
    app.post("/user", user.create);
    // /user/login is used to login with email and password
    app.post("/user/login", user.login);
}
// This file contains the create and login route for user