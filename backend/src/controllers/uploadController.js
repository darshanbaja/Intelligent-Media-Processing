const imageQueue = require("../queue/imageQueue");

const Image = require("../models/Image");

const uploadImage = async (req, res) => {
    try {
        const file = req.file;

        if (!file) {
            return res.status(400).json({
                success: false,
                message: "No image uploaded",
            });
        }

        const image = await Image.create({
            originalName: file.originalname,
            filename: file.filename,
            path: file.path,
            size: file.size,
            mimeType: file.mimetype,
        });

        await imageQueue.add("process-image", {
        imageId: image._id.toString(),
        });

        res.status(201).json({
            success: true,
            message: "Image uploaded successfully",
            imageId: image._id,
            status: image.status,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    uploadImage,
};