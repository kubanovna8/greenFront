import "dotenv/config"
import buildServer from "./app"


const server = buildServer()

const startServer = () => {
  try {
    const PORT = process.env.PORT || 3000;
    server.listen(
      {
        port: PORT,
        host: "0.0.0.0",
      },
      () => {
        console.log(`${new Date()}`);
        console.log(`Server start in: http://localhost:${PORT}`);
        
      }
    );
  } catch (error) {
    console.log(`Server crashed: ${error}`)
    process.exit(1);
    
  }
};
startServer()


