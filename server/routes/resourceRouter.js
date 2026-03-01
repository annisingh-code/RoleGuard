
const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const userResourceModel = require("../Models/userResourcesModel");
const allowRoles = require("../middlewares/roleMiddleware");

const resourceRouter = express.Router();

resourceRouter.post("/", authMiddleware, async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title || !description) {
            return res.status(400).json({ msg: "Please enter title and description" })
        }
        const newResource = await userResourceModel.create({ title, description, createdBy: req.user.id })
        return res.status(201).json({
            success: true,
            data: newResource
        });
    } catch (error) {
        console.error("Request failed, try again later:", error);
        res.status(500).json({ msg: "Internal server error, please try again" });
    }
})


resourceRouter.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.json({ msg: "Invalid resource id" });
        }
        const resource = await userResourceModel.findById(id);
        if (!resource) {
            return res.status(404).json({ msg: "Resource not found" });
        }
        const isOwner = resource.createdBy.toString() === req.user.id;
        const isAdmin = req.user.role === "admin";
        if (isOwner || isAdmin) {
            await userResourceModel.findByIdAndDelete(id)
            return res.status(200).json({ msg: "Resource deleted successfully" });
        }
        return res.status(403).json({ msg: "Not authorized to delete this resource" });
    } catch (error) {
        console.error("Request failed, try again later:", error);
        res.status(500).json({ msg: "Internal server error, please try again" });
    }
});


resourceRouter.get("/", authMiddleware, async (req, res) => {
    try {
        const isAdmin = req.user.role === "admin";
        let resources;

        if (isAdmin) {
            // Admin: Fetch all resources
            resources = await userResourceModel.find();
        } else {
            // Standard User: Fetch only their own resources
            resources = await userResourceModel.find({ createdBy: req.user.id });
        }

        return res.status(200).json({
            success: true,
            data: resources
        });

    } catch (error) {
        console.error("Request failed, try again later:", error);
        res.status(500).json({ msg: "Internal server error, please try again" });
    }
});