import { Command } from 'commander';
import { createProgram } from './index.js';

describe('createProgram', () => {
  it('should create a Command instance', () => {
    const program = createProgram();
    expect(program).toBeInstanceOf(Command);
  });
});

describe('CLI Tool', () => {
  let program;
  let consoleSpy;

  beforeEach(() => {
    program = createProgram();
    consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    jest.spyOn(program, 'outputHelp').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should run without errors', () => {
    expect(() => program.parse(['node', 'test'])).not.toThrow();
  });

  it('should show help by default', () => {
    program.parse(['node', 'test']);
    expect(program.outputHelp).toHaveBeenCalled();
  });

  it('should enable verbose logging', () => {
    program.parse(['node', 'test', '--verbose']);
    expect(program.opts().verbose).toBe(true);
  });

  it('should enable debug logging', () => {
    program.parse(['node', 'test', '--debug']);
    expect(program.opts().debug).toBe(true);
  });

  describe('build command', () => {
    it('should be a registered command', () => {
      const command = program.commands.find((c) => c.name() === 'build');
      expect(command).toBeDefined();
    });

    it('should parse doc-root option', () => {
      program.parse(['node', 'test', 'build', '--doc-root', '/custom/docs']);
      const cmd = program.commands.find((c) => c.name() === 'build');
      expect(cmd.opts().docRoot).toBe('/custom/docs');
    });

    it('should call the build action', () => {
      program.parse(['node', 'test', 'build']);
      expect(consoleSpy).toHaveBeenCalledWith('Building CLI...');
    });
  });

  describe('validate command', () => {
    it('should be a registered command', () => {
      const command = program.commands.find((c) => c.name() === 'validate');
      expect(command).toBeDefined();
    });

    it('should parse exclude option', () => {
      program.parse(['node', 'test', 'validate', '--exclude', 'node_modules/**']);
      const cmd = program.commands.find((c) => c.name() === 'validate');
      expect(cmd.opts().exclude).toEqual(['node_modules/**']);
    });

    it('should call the validate action with patterns and options', () => {
      const patterns = ['src/**/*.js'];
      const options = { exclude: ['node_modules/**'] };
      program.parse(['node', 'test', 'validate', ...patterns, '--exclude', ...options.exclude]);
      expect(consoleSpy).toHaveBeenCalledWith('Validating CLI...');
      expect(consoleSpy).toHaveBeenCalledWith('Patterns:', patterns);
      expect(consoleSpy).toHaveBeenCalledWith('Options:', expect.objectContaining(options));
    });
  });
});
