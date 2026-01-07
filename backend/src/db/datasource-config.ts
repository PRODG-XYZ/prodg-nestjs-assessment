import { DataSource } from 'typeorm';
import { DataSourceOptions } from 'typeorm/browser';
import * as dotenv from 'dotenv';
import { Wallet } from '../entities/wallet.entity';
import { User } from '../entities/user.entity';
import { Transaction } from '../entities/transaction.entity';

dotenv.config();

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT!),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [Wallet, User, Transaction],
  migrations: ['dist/db/migrations/*{.ts,.js}'],
  synchronize: false,
  migrationsRun: true,
  ssl: false,
};

const dataSource = new DataSource(dataSourceOptions);

export default dataSource;
