const bcrypt = require('bcrypt');

const password = 'Hundal@1999#'; // replace with the password you want to hash
const saltRounds = 10;

bcrypt.hash(password, saltRounds, function(err, hash) {
    if (err) {
        console.error('Error hashing password:', err);
        return;
    }
    console.log('Hashed Password:', hash);
});
