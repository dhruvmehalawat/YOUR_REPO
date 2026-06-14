import { Injectable } from '@nestjs/common';

@Injectable()
export class DashboardService {

 async getSummary() {

  return {
   revenue:0,
   expenses:0,
   payroll:0,
   emi:0,
   profit:0,
   serviceDue:0
  };
 }
}