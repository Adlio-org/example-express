import { Nijipe } from '@nijipe/sdk';
import dotenv from 'dotenv';

dotenv.config();

if (!process.env.NIJIPE_API_KEY) {
  throw new Error("Missing NIJIPE_API_KEY");
}

export const nijipe = new Nijipe({
  apiKey: process.env.NIJIPE_API_KEY,
});
