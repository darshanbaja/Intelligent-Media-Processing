const sharp = require("sharp");

const { BLUR_THRESHOLD } = require("../config/constants");

const detectBlur = async (imagePath) => {
    const { data, info } = await sharp(imagePath)
        .greyscale()
        .raw()
        .toBuffer({ resolveWithObject: true });

    const width = info.width;
    const height = info.height;

    const laplacian = [];
    const kernel = [
        [0, 1, 0],
        [1, -4, 1],
        [0, 1, 0],
    ];

    for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
            let value = 0;

            for (let ky = -1; ky <= 1; ky++) {
                for (let kx = -1; kx <= 1; kx++) {
                    const pixel =
                        data[(y + ky) * width + (x + kx)];

                    value += pixel * kernel[ky + 1][kx + 1];
                }
            }

            laplacian.push(value);
        }
    }

    const mean =
        laplacian.reduce((a, b) => a + b, 0) / laplacian.length;

    const variance =
        laplacian.reduce((sum, value) => {
            return sum + Math.pow(value - mean, 2);
        }, 0) / laplacian.length;

    return {
        blurScore: Number(variance.toFixed(2)),
        isBlurry: variance < BLUR_THRESHOLD,
    };
};

module.exports = {
    detectBlur,
};