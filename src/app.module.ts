import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import dns from 'dns';

dns.setServers(["1.1.1.1", "8.8.8.8"]);

//import { AuthModule } from './auth/auth.module';
//import { DashboardModule } from './dashboard/dashboard.module';

@Module({
  imports: [
    ConfigModule.forRoot(),

    MongooseModule.forRoot(process.env.MONGO_URI!),

   // AuthModule,
    //DashboardModule,
  ],
})
export class AppModule {}