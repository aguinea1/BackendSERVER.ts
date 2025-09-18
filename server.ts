import express, {Request, Response} from 'express';
import pingRoutes from "./src/routes/ping.routes";
import { loggerMiddleware } from "./src/middleware/logger.middleware"
const app = express();
const PORT = 3000;

app.use(loggerMiddleware);
app.use(express.json());

app.get('/', (req: Request, res: Response) =>{res.send('YUHUHUHUHU');});

app.use('/ping', pingRoutes);

app.listen(PORT, ()=>{console.log(`Servidor escuchando en http://localhost:${PORT}`);});
