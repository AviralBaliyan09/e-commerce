import {Request,Response,NextFunction} from "express";


const isAuthenticated=(
 req:Request,
 res:Response,
 next:NextFunction
)=>{


    if(!req.session.user){
        return res.redirect("/login");
    }


    next();

};


export default isAuthenticated;