const sharp = require("sharp");

const getMetadata = async (imagePath, fileSize) => {
    const metadata = await sharp(imagePath).metadata();

    return {
        width: metadata.width,
        height: metadata.height,
        format: metadata.format,
        channels: metadata.channels,
        density: metadata.density,
        space: metadata.space,
        hasAlpha: metadata.hasAlpha,
        fileSize: fileSize,
    };
};

module.exports = {
    getMetadata,
};