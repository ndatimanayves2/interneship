import { execSync } from 'child_process';

const port = process.argv[2] || 5000;

try {
  const output = execSync(`netstat -ano | findstr :${port}`, { encoding: 'utf8' });
  const lines = output.split('\n').filter(Boolean);
  const killed = new Set();

  for (const line of lines) {
    const parts = line.trim().split(/\s+/);
    const state = parts[3];
    const pid = parts[4];

    if (state === 'LISTENING' && pid && !killed.has(pid)) {
      try {
        execSync(`taskkill /F /PID ${pid}`);
        console.log(`Killed process ${pid} using port ${port}`);
        killed.add(pid);
      } catch (e) {
        // ignore
      }
    }
  }
} catch (e) {
  // No process found on this port
}

