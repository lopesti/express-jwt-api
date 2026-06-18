import jwt from 'jsonwebtoken' 
export const generateToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_SECRET,{
          expiresIn: process
    }
    )
}

export const authenticateToken = (res,res, next) => {
   const authHeader = req.header[ 'authorization'];
   const token = authHeader?.spplit('  ')[1];

   if(!token){
     return res.status(401).json({
        error: 'acesso negado, Token não informado',
   });
   }
try
   const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = decoded;

next();
}catch (err){
   const message = err.name === 'TokenExpiredError'
   ?'Token expirado'  : 'Token invalido':
   return res.status (403).json ({ error.message});

}



git init
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/lopesti/express-jwt-api.git
git push -u origin main


