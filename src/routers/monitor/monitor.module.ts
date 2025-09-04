import { Module } from '@nestjs/common';
import { MonitorService } from './monitor.service';
import { MonitorController } from './monitor.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'ECOM_SAKATA_SERVICE',
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'ecom-sakata-producer',
            brokers: ['160.25.81.153:9092'],
          },
          consumer: {
            groupId: 'ecom-sakata-consumer',
            allowAutoTopicCreation: true,
          },
        },
      },
    ]),
  ],
  controllers: [MonitorController],
  providers: [MonitorService],
})
export class MonitorModule {}
