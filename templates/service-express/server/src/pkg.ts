import fs from 'node:fs';
import path from 'node:path';

const loadPkg = (pkgPath: string) => {
    return JSON.parse(
        fs.readFileSync(pkgPath, 'utf-8')
    );
};

export const serverDir = path.dirname(require.resolve('#server/package.json'));
const pkgPath = path.join(serverDir, '../package.json');
export const pkg = loadPkg(pkgPath);

