import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_servicios_icono" ADD VALUE 'web';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   UPDATE "servicios" SET "icono" = 'pantalla' WHERE "icono" = 'web';
   ALTER TABLE "servicios" ALTER COLUMN "icono" SET DATA TYPE text;
  ALTER TABLE "servicios" ALTER COLUMN "icono" SET DEFAULT 'grafico'::text;
  DROP TYPE "public"."enum_servicios_icono";
  CREATE TYPE "public"."enum_servicios_icono" AS ENUM('grafico', 'base', 'rayo', 'pantalla', 'caja');
  ALTER TABLE "servicios" ALTER COLUMN "icono" SET DEFAULT 'grafico'::"public"."enum_servicios_icono";
  ALTER TABLE "servicios" ALTER COLUMN "icono" SET DATA TYPE "public"."enum_servicios_icono" USING "icono"::"public"."enum_servicios_icono";`)
}
