#!/usr/bin/env node

import { Command } from 'commander';
import cliBuildCommand from './commands/cli-build.js';
import cliValidateCommand from './commands/cli-validate.js';

export function createProgram() {
  const program = new Command();

  program.name('clibuilder').version('0.1.0').description('A CLI builder using declarative format');

  program
    .option('-v, --verbose', 'enable verbose logging')
    .option('--debug', 'enable debug logging');

  program.configureHelp({
    sortSubcommands: true,
    sortOptions: true,
    showGlobalOptions: true,
  });

  program.exitOverride();

  program.addCommand(cliBuildCommand);
  program.addCommand(cliValidateCommand);

  // Default action to show help if no command is specified
  program.action(() => {
    program.outputHelp();
  });

  return program;
}

export function run() {
  const program = createProgram();
  program.parse(process.argv);
}

function main() {
  run();
}

if (process.env.NODE_ENV !== 'test') {
  main();
}
