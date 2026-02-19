const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/scatch').then(function(){
    console.log('connected');
}).catch(function(err){
   console.log(err); 
});

module.exports = mongoose.connection;//this gives the connection object to the file that requires it, so that we can use it to perform database operations. control over the db