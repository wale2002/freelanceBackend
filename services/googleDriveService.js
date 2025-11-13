const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');

const auth = new google.auth.GoogleAuth({
  keyFile: path.join(__dirname, '../credentials.json'),
  scopes: ['https://www.googleapis.com/auth/drive'],
});

const drive = google.drive({ version: 'v3', auth });

const uploadToGoogleDrive = async (filePath, fileName) => {
  const fileMetadata = {
    name: fileName,
    parents: [process.env.GOOGLE_DRIVE_FOLDER_ID],
  };
  const media = {
    mimeType: 'application/pdf',
    body: fs.createReadStream(filePath),
  };
  try {
    const file = await drive.files.create({
      resource: fileMetadata,
      media,
      fields: 'id',
    });
    await drive.permissions.create({
      resource: { type: 'anyone', role: 'reader' },
      fileId: file.data.id,
      fields: 'id',
    });
    const url = `https://drive.google.com/uc?id=${file.data.id}`;
    fs.unlinkSync(filePath);
    return url;
  } catch (err) {
    fs.unlinkSync(filePath);
    throw err;
  }
};

module.exports = { uploadToGoogleDrive };