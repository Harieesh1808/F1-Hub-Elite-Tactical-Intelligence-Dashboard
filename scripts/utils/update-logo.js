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
            // Skip node_modules or .git
            if(!file.includes('node_modules') && !file.includes('.git')) {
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
    
    // Replace <span class="f1-red">F1</span>&nbsp;<span>HUB</span>
    // Note: Some files might have slightly different spacing
    content = content.replace(/<span class="f1-red">F1<\/span>&nbsp;<span>HUB<\/span>/g, '<img src="https://upload.wikimedia.org/wikipedia/commons/3/33/F1_logo.svg" alt="F1" style="height: 0.8em; vertical-align: middle; margin-right: 8px;"><span>HUB</span>');
    content = content.replace(/<span class="f1-red">F1<\/span>\s*<span>HUB<\/span>/g, '<img src="https://upload.wikimedia.org/wikipedia/commons/3/33/F1_logo.svg" alt="F1" style="height: 0.8em; vertical-align: middle; margin-right: 8px;"><span>HUB</span>');

    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated', file);
});
