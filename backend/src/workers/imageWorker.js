const dotenv = require("dotenv");
const connectDB = require("../config/db");
const sharp = require("sharp");

dotenv.config();
connectDB();

const { Worker } = require("bullmq");
const connection = require("../config/redis");
const Image = require("../models/Image");

const { detectBlur } = require("../services/blurService");

const { checkDuplicate } = require("../services/duplicateService");

const { calculateQuality } = require("../services/qualityService");

const { getMetadata } = require("../services/metadataService");
const { extractText } = require("../services/ocrService");
function startWorker() {
const worker = new Worker(
    "image-processing",
    async (job) => {
        const { imageId } = job.data;

        console.log(`📸 Processing image: ${imageId}`);

        try {
            // Update status to processing
            await Image.findByIdAndUpdate(imageId, {
                status: "processing",
            });

            // Fetch image details
            const image = await Image.findById(imageId);

            // Get metadata
            const metadata = await getMetadata(image.path, image.size);

            // Brightness Analysis
            const stats = await sharp(image.path).stats();

            const brightness = Math.round(
            (stats.channels[0].mean +
                stats.channels[1].mean +
                stats.channels[2].mean) / 3
            );

            let brightnessStatus;

            if (brightness < 70) {
            brightnessStatus = "Too Dark 🌙";
            } else if (brightness > 200) {
            brightnessStatus = "Too Bright ☀️";
            } else {
            brightnessStatus = "Normal ✅";
            }

            // Extract text using OCR
            const extractedText = await extractText(image.path);
            
            // Blur Detection.
            const blurResult = await detectBlur(image.path);

            //Duplicate

            const duplicate = await checkDuplicate(image.path);
            // overall score caculation 
            
            const qualityScore = calculateQuality(
            metadata,
            blurResult,
            extractedText,
            duplicate,
            brightnessStatus
        );


            // Update database
            await Image.findByIdAndUpdate(imageId, {
                status: "completed",
                imageHash: duplicate.hash,
                result: {
                ...metadata,

                extractedText,

                ...blurResult,

                brightness,
                brightnessStatus,

                isDuplicate: duplicate.isDuplicate,
                duplicateImageId: duplicate.duplicateImageId,

                qualityScore,
            },
            });

            console.log(`✅ Completed: ${imageId}`);
        } catch (err) {
            console.error(err);

            await Image.findByIdAndUpdate(imageId, {
                status: "failed",
            });
        }
    },
    {
        connection,
    }
);

worker.on("completed", (job) => {
    console.log(`🎉 Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
    console.log(`❌ Job ${job?.id} failed: ${err.message}`);
});

    console.log("✅ BullMQ Worker Started");
}

module.exports = startWorker;