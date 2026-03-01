const mongoose = require('mongoose');


const resourceSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    { timestamps: true }
);


const userResourceModel = mongoose.model('userData', resourceSchema);

module.exports = userResourceModel