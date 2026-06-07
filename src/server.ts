import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import { createInvoiceRoute } from './routes/create-invoice';
import { webhookRoute } from './routes/webhook';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use('/api/nijipe/webhook', bodyParser.raw({ type: 'application/json' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send(`
    <h1>Storefront</h1>
    <p>Click below to purchase the item.</p>
    <form action="/api/nijipe/create-invoice" method="POST">
      <button type="submit">Buy for $15</button>
    </form>
  `);
});

app.post('/api/nijipe/create-invoice', createInvoiceRoute);
app.post('/api/nijipe/webhook', webhookRoute);

app.listen(port, () => {
  console.log(\`Server is running on http://localhost:\${port}\`);
});
