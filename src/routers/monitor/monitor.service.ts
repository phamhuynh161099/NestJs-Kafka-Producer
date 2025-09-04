import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { CreateMonitorDto } from './dto/create-monitor.dto';
import { UpdateMonitorDto } from './dto/update-monitor.dto';
import { ClientKafka } from '@nestjs/microservices';

@Injectable()
export class MonitorService implements OnModuleInit {
  constructor(@Inject('ECOM_SAKATA_SERVICE') private readonly client: ClientKafka) { }

  async onModuleInit() {
    this.client.subscribeToResponseOf('monitor.tracking.something');

    await this.client.connect();
  }


  async create(createMonitorDto: CreateMonitorDto) {
    return 'This action adds a new monitor';
  }

  async findAll() {
    let randomNumber = Math.random() * 1000
    const killedDragon = await this.client
      .send<any>('monitor.tracking.something', randomNumber)
      .toPromise();

    const ep_something = await this.client.emit('monitor.tracking.ep.something', { userId: 123 });
    console.log('ep_something', ep_something)

    return `This action returns all monitor::${randomNumber} - ${killedDragon}`;
  }

  findOne(id: number) {
    return `This action returns a #${id} monitor`;
  }

  update(id: number, updateMonitorDto: UpdateMonitorDto) {
    return `This action updates a #${id} monitor`;
  }

  remove(id: number) {
    return `This action removes a #${id} monitor`;
  }
}
