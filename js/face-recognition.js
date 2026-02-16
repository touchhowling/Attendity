/**
 * ATTENDENCY - Face Recognition Module
 * Core functions for face detection, recognition, and descriptor management
 */

// Configuration
const FACE_CONFIG = {
    MATCH_THRESHOLD: 0.6,
    MIN_CONFIDENCE: 0.5,
    MODEL_URL: 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.12/model',
    DESCRIPTOR_SIZE: 128
};

async function initializeFaceModels() {
    try {
        console.log('Loading face detection models...');
        await Promise.all([
            faceapi.nets.ssdMobilenetv1.loadFromUri(FACE_CONFIG.MODEL_URL),
            faceapi.nets.faceLandmark68Net.loadFromUri(FACE_CONFIG.MODEL_URL),
            faceapi.nets.faceRecognitionNet.loadFromUri(FACE_CONFIG.MODEL_URL)
        ]);
        console.log('✓ All models loaded successfully');
        return true;
    } catch (error) {
        console.error('Error loading face models:', error);
        throw new Error('Failed to load face recognition models');
    }
}

async function detectFaces(input) {
    try {
        const detections = await faceapi
            .detectAllFaces(input, new faceapi.SsdMobilenetv1Options({
                minConfidence: FACE_CONFIG.MIN_CONFIDENCE
            }))
            .withFaceLandmarks()
            .withFaceDescriptors();
        return detections;
    } catch (error) {
        console.error('Error detecting faces:', error);
        throw error;
    }
}

async function detectSingleFace(input) {
    try {
        const detection = await faceapi
            .detectSingleFace(input, new faceapi.SsdMobilenetv1Options({
                minConfidence: FACE_CONFIG.MIN_CONFIDENCE
            }))
            .withFaceLandmarks()
            .withFaceDescriptor();
        return detection;
    } catch (error) {
        console.error('Error detecting single face:', error);
        throw error;
    }
}

async function extractFaceDescriptor(imageFile) {
    try {
        const img = await loadImageFromFile(imageFile);
        const detection = await detectSingleFace(img);

        if (!detection) {
            throw new Error('No face detected in image');
        }

        const box = detection.detection.box;
        const croppedFace = await cropFaceRegion(img, box);

        return {
            descriptor: Array.from(detection.descriptor),
            confidence: detection.detection.score,
            landmarks: detection.landmarks,
            boundingBox: {
                x: box.x,
                y: box.y,
                width: box.width,
                height: box.height
            },
            croppedFaceDataURL: croppedFace
        };
    } catch (error) {
        console.error('Error extracting face descriptor:', error);
        throw error;
    }
}

async function cropFaceRegion(img, box) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    const padding = 0.2;
    const paddedWidth = box.width * (1 + padding * 2);
    const paddedHeight = box.height * (1 + padding * 2);
    const paddedX = Math.max(0, box.x - box.width * padding);
    const paddedY = Math.max(0, box.y - box.height * padding);

    const size = Math.max(paddedWidth, paddedHeight);
    canvas.width = size;
    canvas.height = size;

    const offsetX = (size - paddedWidth) / 2;
    const offsetY = (size - paddedHeight) / 2;

    ctx.drawImage(
        img,
        paddedX, paddedY, paddedWidth, paddedHeight,
        offsetX, offsetY, paddedWidth, paddedHeight
    );

    return canvas.toDataURL('image/jpeg', 0.9);
}

function compareFaceDescriptors(descriptor1, descriptor2) {
    const distance = faceapi.euclideanDistance(descriptor1, descriptor2);
    const isMatch = distance < FACE_CONFIG.MATCH_THRESHOLD;
    const similarity = Math.max(0, Math.min(100, (1 - distance) * 100));

    return {
        distance,
        isMatch,
        similarity: parseFloat(similarity.toFixed(2)),
        threshold: FACE_CONFIG.MATCH_THRESHOLD
    };
}

function findMatchingStudent(unknownDescriptor, studentDatabase) {
    let bestMatch = null;
    let bestDistance = Infinity;

    for (const student of studentDatabase) {
        if (!student.faceDescriptor) continue;

        const distance = faceapi.euclideanDistance(
            unknownDescriptor,
            student.faceDescriptor
        );

        if (distance < FACE_CONFIG.MATCH_THRESHOLD && distance < bestDistance) {
            bestDistance = distance;
            bestMatch = {
                ...student,
                matchConfidence: (1 - distance) * 100
            };
        }
    }

    return bestMatch;
}

function loadImageFromFile(file) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
            URL.revokeObjectURL(img.src);
            resolve(img);
        };
        img.onerror = () => {
            URL.revokeObjectURL(img.src);
            reject(new Error('Failed to load image'));
        };
        img.src = URL.createObjectURL(file);
    });
}

/**
 * Extract frames from video file
 * @param {File} videoFile - Video file
 * @param {number} framesPerSecond - Number of frames to extract per second (default: 1)
 * @returns {Promise<Array>} Array of canvas elements containing frames
 */
async function extractVideoFrames(videoFile, framesPerSecond = 1) {
    return new Promise((resolve, reject) => {
        const video = document.createElement('video');
        const frames = [];

        video.preload = 'metadata';
        video.muted = true;
        video.playsInline = true;
        video.src = URL.createObjectURL(videoFile);

        video.onloadedmetadata = () => {
            const duration = video.duration;
            const interval = 1 / framesPerSecond;
            let currentTime = 0;

            const captureFrame = () => {
                const canvas = document.createElement('canvas');
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                frames.push(canvas);

                currentTime += interval;

                if (currentTime < duration) {
                    video.currentTime = currentTime;
                } else {
                    URL.revokeObjectURL(video.src);
                    resolve(frames);
                }
            };

            video.onseeked = captureFrame;

            video.onerror = () => {
                URL.revokeObjectURL(video.src);
                reject(new Error('Error loading video'));
            };

            // Start capturing frames
            video.currentTime = currentTime;
        };
    });
}

