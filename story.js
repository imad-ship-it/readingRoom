const { open } = require('node:fs/promises');
const path = require('node:path');
const { pipeline } = require('node:stream/promises');

const storyPath = path.join(__dirname, 'story.txt');

async function sendStory(response) {
  const storyFile = await open(storyPath, 'r');
  await pipeline(storyFile.createReadStream(), response);
}

module.exports = { sendStory };
