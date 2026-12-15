import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Account } from 'src/database/entities/account.entity';

@Injectable()
export class GetAccountLogoUrlUsecase {
  constructor(
    @InjectRepository(Account)
    private accountsRepository: Repository<Account>,
  ) {}

  async get(
    accountHost: string,
  ): Promise<any> {
    console.log(accountHost)

    const account = await this.accountsRepository.findOneBy({ host: accountHost });

    console.log(account)

    return {
      logoUrl: account.logoUrl || "",
      slug: account.slug,
    };
  }
}
