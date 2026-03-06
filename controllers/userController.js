const { users, sessions } = require("../data/users")
const { v4: uuidv4 } = require("uuid")

exports.registerUser = (req, res) => {

    const { name, email, password } = req.body

    const existingUser = users.find(u => u.email === email)

    if (existingUser) {
        return res.status(400).json({ message: "Email already exists" })
    }

    const newUser = {
        id: uuidv4(),
        name,
        email,
        password,
        active: true,
        createdAt: new Date()
    }

    users.push(newUser)

    res.status(201).json(newUser)
}

exports.loginUser = (req, res) => {

    const { email, password } = req.body

    const user = users.find(
        u => u.email === email && u.password === password
    )

    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" })
    }

    const token = uuidv4()

    sessions.push({
        token,
        userId: user.id
    })

    res.json({ message: "Login successful", token })
}

exports.logoutUser = (req, res) => {

    const token = req.headers.authorization

    const index = sessions.findIndex(s => s.token === token)

    if (index === -1) {
        return res.status(401).json({ message: "Invalid session" })
    }

    sessions.splice(index, 1)

    res.json({ message: "Logout successful" })
}

exports.getAllUsers = (req, res) => {

    let result = [...users]

    const { page, limit, sort } = req.query

    if (sort) {
        result.sort((a, b) => a[sort].localeCompare(b[sort]))
    }

    if (page && limit) {

        const start = (page - 1) * limit
        const end = start + Number(limit)

        result = result.slice(start, end)
    }

    res.json(result)
}

exports.getUserById = (req, res) => {

    const user = users.find(u => u.id === req.params.id)

    if (!user) {
        return res.status(404).json({ message: "User not found" })
    }

    res.json(user)
}

exports.updateUser = (req, res) => {

    const user = users.find(u => u.id === req.params.id)

    if (!user) {
        return res.status(404).json({ message: "User not found" })
    }

    user.name = req.body.name || user.name
    user.email = req.body.email || user.email
    user.password = req.body.password || user.password

    res.json(user)
}

exports.deleteUser = (req, res) => {

    const index = users.findIndex(u => u.id === req.params.id)

    if (index === -1) {
        return res.status(404).json({ message: "User not found" })
    }

    users.splice(index, 1)

    res.json({ message: "User deleted successfully" })
}

exports.searchUser = (req, res) => {

    const { name } = req.query

    const result = users.filter(u =>
        u.name.toLowerCase().includes(name.toLowerCase())
    )

    res.json(result)
}

exports.resetPassword = (req, res) => {

    const { email, newPassword } = req.body

    const user = users.find(u => u.email === email)

    if (!user) {
        return res.status(404).json({ message: "User not found" })
    }

    user.password = newPassword

    res.json({ message: "Password reset successful" })
}

exports.blockUser = (req, res) => {

    const user = users.find(u => u.id === req.params.id)

    if (!user) {
        return res.status(404).json({ message: "User not found" })
    }

    user.active = false

    res.json({ message: "User blocked" })
}

exports.activateUser = (req, res) => {

    const user = users.find(u => u.id === req.params.id)

    if (!user) {
        return res.status(404).json({ message: "User not found" })
    }

    user.active = true

    res.json({ message: "User activated" })
}

exports.countUsers = (req, res) => {

    res.json({ totalUsers: users.length })
}

exports.uploadProfileImage = (req, res) => {

    const user = users.find(u => u.id === req.params.id)

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        })
    }

    if (!req.file) {
        return res.status(400).json({
            message: "No file uploaded"
        })
    }

    user.profileImage = req.file.filename

    res.json({
        message: "Profile image uploaded",
        file: req.file.filename
    })
}