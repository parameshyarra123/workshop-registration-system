const fs=require('fs');
const path=require('path');
const {createProfile} = require('./profile');
const content = createProfile('Neo','web developer');
const filePath = path.join(__dirname, 'use.txt');
fs.writeFileSync(filePath,content);
console.log('profile saved ',filePath);