import { SchemaManager } from 'nstarter-entity';
import path from 'node:path';
import { serverDir } from './pkg.js';

export const schemaManager = SchemaManager.Initialize();

const schemaPath = path.join(serverDir, 'resources/entities.schema.json');
schemaManager.loadSchemaDefinition(schemaPath);
