#!/usr/bin/env node

import { Command } from 'commander';

const program = new Command();

program.name('clibuilder').version('0.1.0').description('A CLI builder using declarative format');

program.action(() => {
  console.log('Hello World!');
});

program.parse(process.argv);
