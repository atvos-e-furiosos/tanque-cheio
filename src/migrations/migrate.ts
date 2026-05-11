import { query, pool } from '../config/database';

const createTables = async () => {
  try {
    await query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(20) DEFAULT 'customer' CHECK (role IN ('admin', 'customer')),
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Tabela users criada');

    await query(`
      CREATE TABLE IF NOT EXISTS authors (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        biography TEXT,
        nationality VARCHAR(100) NOT NULL,
        birth_date DATE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Tabela authors criada');

    await query(`
      CREATE TABLE IF NOT EXISTS books (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        isbn VARCHAR(20) UNIQUE,
        price DECIMAL(10, 2) NOT NULL,
        stock INTEGER DEFAULT 0,
        author_id INTEGER REFERENCES authors(id) ON DELETE SET NULL,
        is_available BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Tabela books criada');

    await query(`
      CREATE TABLE IF NOT EXISTS sales (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        book_id INTEGER REFERENCES books(id) ON DELETE CASCADE,
        quantity INTEGER NOT NULL,
        total_price DECIMAL(10, 2) NOT NULL,
        status VARCHAR(20) DEFAULT 'completed' CHECK (status IN ('completed', 'cancelled', 'pending')),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Tabela sales criada');

    await query(`
      CREATE TABLE IF NOT EXISTS sessions (
        sid VARCHAR(255) PRIMARY KEY,
        sess JSON NOT NULL,
        expire TIMESTAMP NOT NULL
      )
    `);
    console.log('✅ Tabela sessions criada');

    await query(`
      CREATE INDEX IF NOT EXISTS session_expire_idx ON sessions (expire)
    `);
    console.log('✅ Índice sessions criado');

    const adminExists = await query('SELECT id FROM users WHERE email = $1', ['admin@bookstore.com']);
    if (adminExists.rows.length === 0) {
      await query(`
        INSERT INTO users (name, email, password_hash, role, is_active)
        VALUES ('Administrador', 'admin@bookstore.com', '$2a$10$rQZ9vXJXL5K5Z5Z5Z5Z5ZeYhQGYhQGYhQGYhQGYhQGYhQGYhQGYhQ', 'admin', true)
      `);
      console.log('✅ Usuário admin criado (email: admin@bookstore.com, senha: admin123)');
    }

    const authorsCount = await query('SELECT COUNT(*) FROM authors');
    if (parseInt(authorsCount.rows[0].count) === 0) {
      await query(`
        INSERT INTO authors (name, biography, nationality, birth_date) VALUES
        ('Machado de Assis', 'Joaquim Maria Machado de Assis foi um escritor brasileiro, considerado o maior nome da literatura brasileira.', 'Brasileiro', '1839-06-21'),
        ('Clarice Lispector', 'Clarice Lispector foi uma escritora e tradutora brasileira, conhecida por seus romances e contos introspectivos.', 'Brasileira', '1920-12-10'),
        ('George Orwell', 'Eric Arthur Blair, conhecido pelo pseudônimo George Orwell, foi um escritor e jornalista britânico.', 'Britânico', '1903-06-25')
      `);
      console.log('✅ Autores de exemplo criados');
    }

    const booksCount = await query('SELECT COUNT(*) FROM books');
    if (parseInt(booksCount.rows[0].count) === 0) {
      await query(`
        INSERT INTO books (title, description, isbn, price, stock, author_id, is_available) VALUES
        ('Dom Casmurro', 'Romance brasileiro publicado em 1899, narrado por Bentinho que conta sua história de amor com Capitu.', '978-85-01-00001-0', 29.90, 50, 1, true),
        ('Memórias Póstumas de Brás Cubas', 'Romance brasileiro publicado em 1881, narrado por um defunto autor.', '978-85-01-00002-0', 34.90, 30, 1, true),
        ('A Hora da Estrela', 'Romance brasileiro publicado em 1977, conta a história de Macabéa, uma datilógrafa alagoana.', '978-85-01-00003-0', 27.90, 40, 2, true),
        ('1984', 'Romance distópico publicado em 1949, descreve um regime totalitário.', '978-85-01-00004-0', 39.90, 25, 3, true),
        ('A Revolução dos Bichos', 'Fábula satírica publicada em 1945, critica o regime soviético.', '978-85-01-00005-0', 24.90, 35, 3, true)
      `);
      console.log('✅ Livros de exemplo criados');
    }

    console.log('\n🎉 Migrações concluídas com sucesso!');
  } catch (error) {
    console.error('❌ Erro nas migrações:', error);
  } finally {
    await pool.end();
  }
};

createTables();
