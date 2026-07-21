const { imageHash } = require("image-hash");
const Image = require("../models/Image");

const getHash = (imagePath) => {
    return new Promise((resolve, reject) => {
        imageHash(imagePath, 16, true, (error, data) => {
            if (error) return reject(error);
            resolve(data);
        });
    });
};

const checkDuplicate = async (imagePath) => {

    const hash = await getHash(imagePath);

    const existing = await Image.findOne({
        imageHash: hash
    });

    return {
        hash,
        isDuplicate: !!existing,
        duplicateImageId: existing ? existing._id : null
    };
};

module.exports = {
    checkDuplicate,
};