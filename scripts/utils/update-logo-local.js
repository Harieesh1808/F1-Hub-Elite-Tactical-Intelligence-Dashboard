const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            if(!file.includes('node_modules') && !file.includes('.git') && !file.includes('temp')) {
                results = results.concat(walk(file));
            }
        } else {
            if (file.endsWith('.html')) results.push(file);
        }
    });
    return results;
}

const htmlFiles = walk(rootDir);

htmlFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    const isRoot = path.dirname(file) === rootDir;
    const logoPath = isRoot ? 'temp/f1-logo.svg' : '../temp/f1-logo.svg';

    // Replace the wikimedia URL with the local one
    content = content.replace(/https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/3\/33\/F1_logo\.svg/g, logoPath);

    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated', file, 'with', logoPath);
});
