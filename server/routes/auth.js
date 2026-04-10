const router = require('express').Router();
const jwt = require('jsonwebtoken');

const USER = { username:"admin", password:"admin123" };

router.post('/login',(req,res)=>{
  const {username,password} = req.body;
  if(username!==USER.username || password!==USER.password){
    return res.status(400).json({msg:'invalid'});
  }
  const token = jwt.sign({username}, "secret123",{expiresIn:'7d'});
  res.json({token});
});

module.exports = router;
