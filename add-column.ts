import { createClient } from '@libsql/client';

const client = createClient({
  url: 'file:./database.db',
});

async function main() {
  try {
    console.log('Adding ticket_digits column to raffles table...');
    await client.execute('ALTER TABLE raffles ADD COLUMN ticket_digits INTEGER NOT NULL DEFAULT 4;');
    console.log('Column added successfully!');
  } catch (error) {
    console.error('Error adding column:', error);
  } finally {
    client.close();
  }
}

main();
