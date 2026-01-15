
import { db } from './src/db';
import { paymentReports } from './src/db/schema';
import { gte } from 'drizzle-orm';

async function main() {
  const recentReports = await db.select({
    id: paymentReports.id,
    buyerName: paymentReports.buyerName,
    raffleName: paymentReports.raffleName,
    raffleDate: paymentReports.raffleDate,
    purchaseDate: paymentReports.purchaseDate
  })
  .from(paymentReports)
  .where(gte(paymentReports.purchaseDate, '2025-12-10'));
  
  const differentDates = recentReports.filter(r => r.raffleDate !== "22 de Diciembre de 2025");
  
  console.log('Recent reports with date OTHER than 22 Dec:', differentDates.length);
  if (differentDates.length > 0) {
    console.table(differentDates.slice(0, 20));
  }
}

main().catch(console.error);
