import { existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      !specifier.endsWith('.ts') &&
      !specifier.endsWith('.tsx') &&
      !specifier.endsWith('.js') &&
      !specifier.endsWith('.mjs') &&
      context.parentURL
    ) {
      const parentPath = fileURLToPath(context.parentURL);
      const candidateTs = new URL(`${specifier}.ts`, pathToFileURL(parentPath));
      if (existsSync(fileURLToPath(candidateTs))) {
        return nextResolve(candidateTs.href, context);
      }
      const candidateTsx = new URL(`${specifier}.tsx`, pathToFileURL(parentPath));
      if (existsSync(fileURLToPath(candidateTsx))) {
        return nextResolve(candidateTsx.href, context);
      }
    }
    return nextResolve(specifier, context);
  },
});
