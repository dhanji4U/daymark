import "dotenv/config";
import app from "@/app.js";
import { env } from "@/config/env.js";

const PORT = env.PORT;

app.listen(PORT, () => {
    console.log(`${env.APP_NAME} is running on port ${PORT}`);
});