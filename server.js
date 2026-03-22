const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Tell the server to share the files inside the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Catch-all: If a request doesn't match a file, send them to index.html
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Boot up the server
app.listen(PORT, () => {
    console.log(`========================================`);
    console.log(`[ SYSTEM ONLINE ]`);
    console.log(`KUROTATSU NETWORK running on port ${PORT}`);
    console.log(`ACCESS LINK: http://localhost:${PORT}`);
    console.log(`========================================`);
});