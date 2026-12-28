import { pathToFileURL, fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';
import { resolve as resolvePath } from 'node:path';

// Match jsconfig aliases and Next's extensionless imports for store integration tests.
export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith('@/')) {
    const base = resolvePath(process.cwd(), specifier.slice(2));
    for (const suffix of ['', '.js']) {
      if (existsSync(base + suffix)) return { url: pathToFileURL(base + suffix).href, shortCircuit: true };
    }
  }
  if (specifier.startsWith('.') && context.parentURL) {
    const url = new URL(specifier, context.parentURL);
    if (!existsSync(fileURLToPath(url)) && existsSync(fileURLToPath(url)+'.js')) {
      return { url: url.href+'.js', shortCircuit: true };
    }
  }
  return nextResolve(specifier, context);
}
