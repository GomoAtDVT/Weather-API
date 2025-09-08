import express from 'express';
import cors from 'cors';
import { AllRoutes } from './routes/AllRoutes.js';

const PORT = 5000;
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', AllRoutes);


app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));