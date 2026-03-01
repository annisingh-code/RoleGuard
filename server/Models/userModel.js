const bcrypt = require("bcrypt")
const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({
    name: { type: String, required: true, },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" }
});

// IMPORTANT: Define the pre-save hook BEFORE compiling the model
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        return next();
    }

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});

// Compile and export the model at the very end
const userModel = mongoose.model("User", userSchema);
module.exports = userModel;

// userSchema.pre("save", function (next) {
//     if (this.isModified("password")) {
//         const user = this
//         bcrypt.genSalt(10, function (err, salt) {
//             if (err) return next(err);
//             bcrypt.hash(user.password, salt, function (err, hash) {
//                 if (err) return next(err);
//                 user.password = hash
//                 next()
//             });
//         });
//     } else {
//         next()
//     }
// });