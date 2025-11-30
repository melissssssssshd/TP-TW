const { sequelize } = require('./config/database');
const db = require('./models');

async function testDatabase() {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log('✅ Database connection has been established successfully.');

    // List all tables
    const [tables] = await sequelize.query("SELECT name FROM sqlite_master WHERE type='table'");
    console.log('\n📋 Database tables:');
    console.table(tables.map(t => ({ 'Table Name': t.name })));

    // Try to count records in each table
    console.log('\n📊 Record counts:');
    for (const table of tables) {
      try {
        const [count] = await sequelize.query(`SELECT COUNT(*) as count FROM ${table.name}`);
        console.log(`- ${table.name}: ${count[0].count} records`);
      } catch (e) {
        console.log(`- ${table.name}: Error - ${e.message}`);
      }
    }

  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
  } finally {
    await sequelize.close();
  }
}

testDatabase();
