import fs from 'node:fs';
import path from 'node:path';
import { glob } from 'glob';
import { createHash } from 'node:crypto';
import * as TJS from 'typescript-json-schema';

const config = {
    entityDir: './src/entities',
    schemaFile: './resources/entities.schema.json'
};

const globMatch = `${ config.entityDir }/**/*.ts`;
const hashFile = `${ config.schemaFile }.sha1sum`;

const searchEntityFiles = async () => {
    return await glob(globMatch, {
        cwd: './',
        root: './',
        mark: true,
        dot: true,
        ignore: []
    });
};

/**
 * 生成文件内容 hash
 * @param files
 */
const generateHash = async (files: string[]) => {
    const shasum = createHash('sha1');
    for (const file of files) {
        const content = fs.readFileSync(file, 'utf-8');
        shasum.update(content);
    }
    return shasum.digest('hex');
};

const buildSchema = (files: string[]) => {
    const { ts } = TJS;
    const project = ts.getParsedCommandLineOfConfigFile(path.resolve('tsconfig.build.json'), {}, {
        ...ts.sys,
        onUnRecoverableConfigFileDiagnostic(error) {
            throw new Error(ts.flattenDiagnosticMessageText(error.messageText, '\n'));
        }
    });
    if (!project) {
        throw new Error('Unable to load tsconfig.build.json');
    }
    if (project.errors.length) {
        throw new Error(ts.flattenDiagnosticMessageText(project.errors[0].messageText, '\n'));
    }
    const sources = files.map(file => path.resolve(file).split(path.sep).join('/'));
    const program = ts.createProgram(sources, project.options);
    const schema = TJS.generateSchema(program, '*', {
        required: true,
        excludePrivate: true,
        noExtraProps: true
    }, sources);
    if (!schema?.definitions || !Object.keys(schema.definitions).length) {
        throw new Error('No entity schema definitions found');
    }
    fs.mkdirSync(path.dirname(config.schemaFile), { recursive: true });
    fs.writeFileSync(config.schemaFile, JSON.stringify(schema, null, 4) + '\n');
};

const runSchemaCheck = async () => {
    const files = await searchEntityFiles();
    let oriHash = '';
    try {
        oriHash = fs.readFileSync(hashFile, 'utf-8');
    } catch (err) {}

    const hash = await generateHash(files);
    if (!process.argv.includes('--force') && fs.existsSync(config.schemaFile) && oriHash === hash) {
        return;
    }
    buildSchema(files);
    fs.writeFileSync(hashFile, hash, 'utf-8');
};

if (require.main === module) {
    runSchemaCheck().then();
}
