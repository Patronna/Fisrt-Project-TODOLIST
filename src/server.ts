import app from "./app";
import { createServer } from "http";
import config from "../environnement/config";


const httpServer = createServer(app);
const PORT = config.port || 3000;

httpServer.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
