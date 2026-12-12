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
    const p = isRoot ? '' : '../';

    const newFooter = `  <footer class="global-footer">
    <div class="footer-left">F1 HUB &copy; 2026 <span style="color: #E8002D; margin: 0 10px;">|</span> ELITE TACTICAL INTELLIGENCE</div>
    <div class="footer-right">
      <a href="${p}index.html">Home</a>
      <a href="${p}dashboard/dashboard.html">Dashboard</a>
      <a href="${p}drivers/drivers.html">Drivers</a>
      <a href="${p}teams/teams.html">Teams</a>
      <a href="${p}circuit_explorer/index.html">Tracks</a>
      <a href="${p}strategy/strategy.html">Strategy</a>
      <a href="${p}stats/stats.html">Stats</a>
      <a href="${p}calendar/index.html">Calendar</a>
      <a href="${p}fan_zone/fanzone.html">Fan Zone</a>
      <a href="${p}contact_us/contact.html">Contact</a>
    </div>
  </footer>`;

    // Try to replace existing footer
    const footerRegex = /<footer class="global-footer"[\s\S]*?<\/footer>/;
    if (footerRegex.test(content)) {
        content = content.replace(footerRegex, newFooter);
    } else {
        // If no footer, insert before </body> or <script src="app.js"></script>
        content = content.replace(/<\/body>/, newFooter + '\n</body>');
    }

    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated footer in', file);
});
