const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: { type: String },
    role: { type: String, enum: ['user','admin'], default: 'user' },
    avatar: { type: String },
    profilePicture: { type: String, default: '' },
    phone: { type: String },
    notificationsEnabled: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now },
    bio: { type: String },
    isVerified: { type: Boolean, default: false }
}, { timestamps: true });

// Hash password
/*userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};*/

module.exports = mongoose.model("User", userSchema, 'users');





