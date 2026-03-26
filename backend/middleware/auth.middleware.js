import jwt from 'jsonwebtoken';

export const userAuth = (req, res, next) => {
    try {
        const token = req.cookies?.token || req.headers?.authorization?.split(" ")[1];
        if (!token) {
            return res.status(401).json({ success: false, message: "No token provided" });
        }

        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

        if (!tokenDecode.id) {
            return res.status(401).json({ success: false, message: "Invalid token" });
        }

        req.userId = tokenDecode.id; // ✅ store userId from token
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: "Invalid token", error: error.message });
    }
};
