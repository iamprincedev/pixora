const ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey: "public_yn9XBj4d12c/xEbL4OW24F92DQA=",
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: "https://ik.imagekit.io/7sealord",
});

async function uploadImage(buffer) {
  const result = await imagekit.upload({
    file: buffer.toString("base64"),
    fileName: "image.jpg",
  });

  return result;
}

module.exports = uploadImage;
