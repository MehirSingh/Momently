const ImageKit = require("@imagekit/nodejs");

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLICKEY,
    privateKey: process.env.IMAGEKIT_PRIVATEKEY,
    urlEndpoint: process.env.IMAGEKIT_URLENDPOINT,
});

async function uploadFile(buffer) {
    try {
        const result = await imagekit.files.upload({
            file: buffer.toString("base64"),
            fileName: "image.jpg",
        });

        console.log("Image uploaded:", result);

        return result;
    } catch (err) {
        console.error("ImageKit Error:", err);
        throw err;
    }
}

module.exports = uploadFile;