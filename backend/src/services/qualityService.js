const { QUALITY } = require("../config/constants");

const calculateQuality = (
    metadata,
    blurResult,
    extractedText,
    duplicate,
    brightnessStatus
) => {

    let score = 100;

    // Blur penalty
    if (blurResult.isBlurry)
        score -= QUALITY.BLUR_PENALTY;

    // Brightness penalty
if (
    brightnessStatus === "Too Dark 🌙" ||
    brightnessStatus === "Too Bright ☀️"
)
    score -= QUALITY.BRIGHTNESS_PENALTY;

    // OCR penalty
    if (!extractedText || extractedText.length < 5)
        score -= QUALITY.OCR_PENALTY;

    // Low resolution penalty
    if (
        metadata.width < 500 ||
        metadata.height < 500
    )
        score -= QUALITY.LOW_RESOLUTION_PENALTY;

    // Duplicate penalty
    if (duplicate.isDuplicate)
        score -= QUALITY.DUPLICATE_PENALTY;

    // Prevent negative score
    if (score < 0)
        score = 0;

    return score;
};

module.exports = {
    calculateQuality,
};