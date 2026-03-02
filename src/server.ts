import { createApp } from './app';
import { validateEnv } from './lib/env';

// Validate environment on startup
validateEnv();

const app = createApp();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
