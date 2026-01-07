import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { InitiateTransactionDto } from './dtos/initiate-transaction.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('initiate-transaction')
  async initiateTransaction(@Body() body: InitiateTransactionDto) {
    return await this.appService.initiateTransaction(body);
  }
}
