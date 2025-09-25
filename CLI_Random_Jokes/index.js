import https from "https";

const api = "https://official-joke-api.appspot.com/random_joke";

https
  .get(api, (response) => {
    let data = "";

    response.on("data", (chunk) => {
      data += chunk;
    });

    response.on("end", () => {
      data = JSON.parse(data);

      console.log("\nHere is your Joke!");
      console.log(`\n${data.setup}`);
      console.log(data.punchline, "\n");
    });
  })
  .on("error", (err) => {
    console.log("Error: ", err.message);
  });
