const multer = require("multer")
const path = require("path")

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, "uploads/")
    },

    filename: (req, file, cb) => {

        const uniqueName =
            Date.now() + "-" + file.originalname

        cb(null, uniqueName)
    }

})

const fileFilter = (req, file, cb) => {

    const allowedTypes = ["image/jpeg", "image/png"]

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true)
    } else {
        cb(new Error("Only JPG and PNG allowed"), false)
    }
}

const upload = multer({
    storage: storage,
    fileFilter: fileFilter
})

module.exports = upload