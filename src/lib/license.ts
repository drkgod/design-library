import { readFile } from 'node:fs/promises';
import path from 'node:path';

export async function detectLicense(repoDir: string): Promise<string | null> {
  for (const name of ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'LICENCE', 'COPYING']) {
    try {
      const text = (await readFile(path.join(repoDir, name), 'utf8')).slice(0, 20_000);
      if (/Apache License\s+Version 2\.0/i.test(text)) return 'Apache-2.0';
      if (/MIT License/i.test(text) || (/Permission is hereby granted, free of charge/i.test(text) && /THE SOFTWARE IS PROVIDED ["“]AS IS/i.test(text))) return 'MIT';
      if (/GNU GENERAL PUBLIC LICENSE\s+Version 3/i.test(text)) return 'GPL-3.0-only';
      if (/Mozilla Public License Version 2\.0/i.test(text)) return 'MPL-2.0';
      if (/BSD 3-Clause/i.test(text)) return 'BSD-3-Clause';
      if (/BSD 2-Clause/i.test(text)) return 'BSD-2-Clause';
      if (/ISC License/i.test(text)) return 'ISC';
      return 'OTHER';
    } catch { /* tenta o próximo nome */ }
  }
  return null;
}
