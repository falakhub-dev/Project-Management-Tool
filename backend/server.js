import http from 'http';
import app from './src/app.js';
const PORT = process.env.PORT || 5000;

const server = http.createServer(app);
server.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));

// Run once, then revert server.js  to the original.
// backend/server.js (temporary)
// import http from 'http';
// import app from './src/app.js';
// import { seed } from './src/utils/seed.js';
// seed().then(() => {
  // const PORT = process.env.PORT || 5000;
  // http.createServer(app).listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
// });
