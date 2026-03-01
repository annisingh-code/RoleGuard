

const allowRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ msg: "Forbidden: You don't have permission to access this resource" });
        }
        next();
    }
}


module.exports = allowRoles