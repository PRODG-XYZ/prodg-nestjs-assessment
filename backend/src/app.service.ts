import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from './entities/transaction.entity';
import { InitiateTransactionDto } from './dtos/initiate-transaction.dto';
import { Wallet } from './entities/wallet.entity';
import { User } from './entities/user.entity';

@Injectable()
export class AppService {
  constructor(
    @InjectRepository(Transaction)
    private readonly transactionRepository: Repository<Transaction>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}
  getHello(): string {
    return 'Hello World!';
  }

  async initiateTransaction(body: InitiateTransactionDto) {
    const user = await this.userRepository.findOne({
      where: { id: body.userId },
      relations: ['wallet'],
    });

    if (user?.wallet?.balance! >= body.amount) {
      throw new BadRequestException('Insufficient balance in wallet');
    }

    const newTransaction = this.transactionRepository.create({
      wallet: user?.wallet!,
      amount: body.amount,
      purpose: body.purpose,
      status: 'PENDING',
      currency: body.currency,
    });

    return this.transactionRepository.save(newTransaction);
  }
}
