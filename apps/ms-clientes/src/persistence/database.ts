import pg from 'pg';
const { Pool } = pg;

export const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'gestion_clientes',
    password: 'admin', 
    port: 5432,
});

// PRUEBA DE CONEXIÓN
pool.connect()
  .then(() => console.log('✅ Conexión a PostgreSQL exitosa'))
  .catch((err) => {
      console.error('❌ ERROR AL CONECTAR A LA BASE DE DATOS:');
      console.error(err.message);
      // No cerramos el proceso aquí para ver si el servidor sigue vivo
  });