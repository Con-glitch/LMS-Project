const adminAuthentication = (req, res, next) => {
    if(req.user.role !== "Admin"){
        return res.status(401).json({
            err:"Access Denied"
        })
    }
    next()
}
const studentAuthentication = (req, res, next) => {
    if(req.user.role !== "Student"){
        return res.status(401).json({
            err:"Access Denied"
        })
    }
    next()
}
const teacherAuthentication = (req, res, next) => {
    if(req.user.role !== "Teacher"){
        return res.status(401).json({
            err:"Access Denied"
        })
    }
    next()
}
module.exports = {
    adminAuthentication,
    teacherAuthentication,
    studentAuthentication
}