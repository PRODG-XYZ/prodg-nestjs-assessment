import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { dataSourceOptions } from './db/datasource-config';
import { Transaction } from './entities/transaction.entity';
import { User } from './entities/user.entity';
import { Wallet } from './entities/wallet.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot(dataSourceOptions),
    TypeOrmModule.forFeature([Transaction, User, Wallet]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
