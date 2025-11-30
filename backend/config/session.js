const session = require('express-session');
const { v4: uuidv4 } = require('uuid');

const sessionConfig = {
  secret: process.env.SESSION_SECRET || 'votre_secret_tres_securise',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000, // 24 heures
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  },
  genid: () => uuidv4(),
};

// En production, utilisez un store de session comme connect-redis
if (process.env.NODE_ENV === 'production') {
  const RedisStore = require('connect-redis')(session);
  const { createClient } = require('redis');
  
  const redisClient = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
  });
  
  redisClient.connect().catch(console.error);
  
  sessionConfig.store = new RedisStore({
    client: redisClient,
    prefix: 'sess:',
  });
}

module.exports = session(sessionConfig);
