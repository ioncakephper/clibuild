import { Command } from 'commander';

const command = new Command('build');
command.description('Build a CLI');
command.argument('[patterns...]', 'file patterns to include in the build');

command.option('-d, --doc-root <path>', 'path to documentation root', 'docs');

command.action(() => {
  console.log('Building CLI...');
});

export default command;
