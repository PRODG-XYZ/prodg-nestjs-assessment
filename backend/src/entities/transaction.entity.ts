import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Wallet } from './wallet.entity';

@Entity()
export class Transaction {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Wallet, (wallet) => wallet.transactions)
  wallet: Wallet;

  @Column({ type: 'decimal', precision: 5, scale: 1, default: 0 })
  amount: number;

  @Column()
  purpose: string;

  @Column()
  status: string;

  @Column()
  currency: string;
}
