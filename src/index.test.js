import { exec } from 'child_process';
import path from 'path';

const cliPath = path.join(process.cwd(), 'src', 'index.js');

describe('CLI Basic Functionality', () => {
  test('should output "Hello World!" when run without arguments', (done) => {
    exec(`node "${cliPath}"`, (error, stdout, stderr) => {
      if (error) {
        console.error(`exec error: ${error}`);
        return done(error);
      }
      expect(stdout.trim()).toBe('Hello World!');
      expect(stderr).toBe('');
      done();
    });
  });

  test('should display version information with --version', (done) => {
    exec(`node "${cliPath}" --version`, (error, stdout, stderr) => {
      if (error) {
        console.error(`exec error: ${error}`);
        return done(error);
      }
      // Assuming the version is '0.1.0' from package.json/program.version()
      expect(stdout.trim()).toBe('0.1.0');
      expect(stderr).toBe('');
      done();
    });
  });

  test('should display help information with --help', (done) => {
    exec(`node "${cliPath}" --help`, (error, stdout, stderr) => {
      if (error) {
        console.error(`exec error: ${error}`);
        return done(error);
      }
      expect(stdout).toContain('Usage: clibuilder [options]');
      expect(stdout).toContain('A CLI builder using declarative format');
      expect(stderr).toBe('');
      done();
    });
  });
});
