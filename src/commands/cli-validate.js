import { Command } from 'commander';

const command = new Command('validate');
command.description('Validate a CLI');
command.argument('[patterns...]', 'file patterns to include in the build');

command.option('-e, --exclude <patterns...>', 'file patterns to exclude from the build');

command.action((patterns, options) => {
  console.log('Validating CLI...');
  console.log('Patterns:', patterns);
  console.log('Options:', options);
});

export default command;
