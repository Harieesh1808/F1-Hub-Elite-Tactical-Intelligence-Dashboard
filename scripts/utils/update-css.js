const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();

const globalFooterCSS = `

/* === GLOBAL FOOTER === */
.global-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 2rem 5%;
    background: #0A0A0C;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    font-family: 'Inter', sans-serif;
    position: relative;
    z-index: 1000;
    margin-top: 3rem;
    width: 100%;
    box-sizing: border-box;
}

.footer-left {
    color: rgba(255, 255, 255, 0.5);
    font-size: 0.8rem;
    letter-spacing: 1px;
    display: flex;
    align-items: center;
}

.footer-right {
    display: flex;
    gap: 1.5rem;
    flex-wrap: wrap;
}

.footer-right a {
    color: rgba(255, 255, 255, 0.5);
    text-decoration: none;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    transition: color 0.3s;
}

.footer-right a:hover {
    color: #fff;
}
`;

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
            if (file.endsWith('.css')) results.push(file);
        }
    });
    return results;
}

const cssFiles = walk(rootDir);

cssFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Only append if it doesn't already exist
    if (!content.includes('.global-footer {')) {
        content += globalFooterCSS;
        fs.writeFileSync(file, content, 'utf8');
        console.log('Appended to', file);
    } else {
        // Maybe it exists but is broken? Let's just do a replace if we want to update it.
        // But strategy/style.css has it and root style.css has it. We'll just leave it if it exists.
        console.log('Already exists in', file);
    }
});
