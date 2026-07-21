const { createWorker } = require("tesseract.js");

const extractText = async (imagePath) => {
    const worker = await createWorker("eng");

    const {
        data: { text },
    } = await worker.recognize(imagePath);

    await worker.terminate();

    return text.trim();
};

module.exports = {
    extractText,
};