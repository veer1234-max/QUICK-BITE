import jwt from 'jsonwebtoken';
export default function auth(req,res,next){const token=req.headers.token||req.headers.authorization?.replace('Bearer ',''); if(!token)return res.status(401).json({success:false,message:'Not authorized'}); try{req.userId=jwt.verify(token,process.env.JWT_SECRET).id; next()}catch(e){res.status(401).json({success:false,message:'Invalid token'})}}
