const fs = require('fs');
const path = require('path');

const directory = '/home/linux/Documents/syncthing/2273 Scarborough Way/AirBnb/photos/new'; // Replace this with your directory path

fs.readdir(directory, (err, files) => {
    if (err) {
        console.error('Error reading directory:', err);
        return;
    }

    // Filter out directories
    files = files.filter(file => fs.statSync(path.join(directory, file)).isFile());

    // Sort files by creation time
    files.sort((a, b) => {
        return fs.statSync(path.join(directory, a)).birthtimeMs - fs.statSync(path.join(directory, b)).birthtimeMs;
    });

    // Rename files with prefix
    files.forEach((file, index) => {
        const prefix = `${(index + 1).toString().padStart(2, '0')}_`;
        fs.renameSync(path.join(directory, file), path.join(directory, `${prefix}${file}`));
    });
});
