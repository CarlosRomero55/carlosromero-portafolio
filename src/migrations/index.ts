import * as migration_20261111_181903_inicial from './20261111_181903_inicial';
import * as migration_20261113_182146_blob_storage from './20261113_182146_blob_storage';
import * as migration_20261113_195519_caso_estudio_y_catalogo from './20261113_195519_caso_estudio_y_catalogo';
import * as migration_20261113_204237_articulos from './20261113_204237_articulos';
import * as migration_20261118_013559_historia_pork from './20261118_013559_historia_pork';
import * as migration_20261207_235634_icono_web from './20261207_235634_icono_web';

export const migrations = [
  {
    up: migration_20261111_181903_inicial.up,
    down: migration_20261111_181903_inicial.down,
    name: '20261111_181903_inicial',
  },
  {
    up: migration_20261113_182146_blob_storage.up,
    down: migration_20261113_182146_blob_storage.down,
    name: '20261113_182146_blob_storage',
  },
  {
    up: migration_20261113_195519_caso_estudio_y_catalogo.up,
    down: migration_20261113_195519_caso_estudio_y_catalogo.down,
    name: '20261113_195519_caso_estudio_y_catalogo',
  },
  {
    up: migration_20261113_204237_articulos.up,
    down: migration_20261113_204237_articulos.down,
    name: '20261113_204237_articulos',
  },
  {
    up: migration_20261118_013559_historia_pork.up,
    down: migration_20261118_013559_historia_pork.down,
    name: '20261118_013559_historia_pork',
  },
  {
    up: migration_20261207_235634_icono_web.up,
    down: migration_20261207_235634_icono_web.down,
    name: '20261207_235634_icono_web'
  },
];
