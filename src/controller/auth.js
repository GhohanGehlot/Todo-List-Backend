import bcrypt from 'bcrypt';
import userSchema from '../models/users.model.js';

const password = userSchema.password;
const saltRounds = 10;


bcrypt.genSalt( saltRounds , (err , salt) => {
    bcrypt.hash(password , salt , (err , salt) => {
        
    })
} )

