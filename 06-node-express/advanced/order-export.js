// Sends any number of orders as one CSV file, without holding them all in memory.
import { pipeline } from "node:stream/promises";

async function* toCsv(orders) {
  yield "id,area,total\n";
  for await (const { id, area, total } of orders) yield `${id},${area},${total}\n`;
}

// `readOrders` gives the orders one after the other, for example from a database cursor.
export const exportOrders = (readOrders) => async (req, res) => {
  res.attachment("orders.csv"); // The browser saves the answer as a file.
  try {
    await pipeline(toCsv(readOrders()), res);
  } catch (error) {
    // Somebody closed the page in the middle of the download. That is not our mistake.
    if (error.code !== "ERR_STREAM_PREMATURE_CLOSE") throw error;
  }
};
