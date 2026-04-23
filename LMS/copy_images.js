const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\Mohamed\\.gemini\\antigravity\\brain\\bc845989-543b-484a-adc6-33c2ef8f4604';
const destDir = 'c:\\Users\\Mohamed\\Desktop\\LMS';

const images = [
    'lms_concept_illustration_1774801776632.png',
    'smart_environment_illustration_1774801904367.png',
    'digital_quiz_illustration_1774801987347.png'
];

images.forEach(img => {
    const src = path.join(srcDir, img);
    const dest = path.join(destDir, img);
    if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
        console.log(`Copied ${img}`);
    } else {
        console.log(`Source not found: ${src}`);
    }
});
