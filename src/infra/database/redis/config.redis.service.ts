import { createClient, RedisClientType } from 'redis';

export class RedisClient {
  private readonly client: RedisClientType;
  private url:string

  constructor(url: string = 'redis://localhost:6379') {
    this.client = createClient({ url });
    this.url = url

    this.client.on('error', (err) => {
      console.error('❌ Redis error:', err);
    });
  }

  async connect(): Promise<void> {
    if (!this.client.isOpen) {
      await this.client.connect();
      console.log('✅ Connected to Redis');
    }
  }

  get Client(): RedisClientType {
    return this.client;
  }
 

  async disconnect(): Promise<void> {
    if (this.client.isOpen) {
      await this.client.quit();
    }
  }

}

