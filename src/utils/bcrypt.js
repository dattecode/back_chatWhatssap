import bcrypt from "bcryptjs";

const salt = bcrypt.genSaltSync(10);

const hashPassword = (password) => bcrypt.hashSync(password, salt);

const comparePassword = (userPassword, bdPassword) =>{
  console.log(userPassword, bdPassword);
  
  return bcrypt.compareSync(userPassword, bdPassword)
}

export const bcryptUtils = { hashPassword, comparePassword };