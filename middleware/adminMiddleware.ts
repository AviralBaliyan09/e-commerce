import {
    Request,
    Response,
    NextFunction
} from "express";


const isAdmin = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {

    if (!req.session.user) {

        res.status(401).json({
            message: "Not authenticated",
        });

        return;
    }

    if (req.session.user.role !== "admin") {

        res.status(403).json({
            message: "Admin access required",
        });

        return;
    }

    next();
};

export default isAdmin;