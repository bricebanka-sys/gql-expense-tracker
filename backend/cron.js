import cron from "cron";
import https from "https";


const URL = "https://gql-expense-tracker-n4c9.onrender.com";


const job = new cron.CronJob("*/40 * * * *", function () {
  https
    .get(URL, (res) => {
      if (res.statusCode === 200) {
        console.log("GET request sent successfully");
      } else {
        console.log("GET request failed", res.statusCode);
      }
    })
    .on("error", (err) => {
      console.error("Error while sending request", err);
    });
});

export default job;