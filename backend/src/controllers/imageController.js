const mongoose = require("mongoose");
const Image = require("../models/Image");

const getImageStatus = async (req, res) => {
    try {
        const { imageId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(imageId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid image ID",
            });
        }

        const image = await Image.findById(imageId);

        if (!image) {
            return res.status(404).json({
                success: false,
                message: "Image not found",
            });
        }

        res.status(200).json({
            success: true,
            imageId: image._id,
            status: image.status,
            result: image.result,
            createdAt: image.createdAt,
            updatedAt: image.updatedAt,
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

module.exports = {
    getImageStatus,
};