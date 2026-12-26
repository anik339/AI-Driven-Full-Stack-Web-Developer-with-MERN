// Problem 49: CLI options parser
// Explanation: Parse --key=value command-line flags.
// Tip: Try the challenge BEFORE looking at this answer.
function parseFlags(args) {
  return Object.fromEntries(args.filter(x => x.startsWith('--') && x.includes('=')).map(x => {
    const [key, ...value] = x.slice(2).split('=');
    return [key, value.join('=')];
  }));
}
console.log(parseFlags(['--port=4000', '--mode=dev']));
