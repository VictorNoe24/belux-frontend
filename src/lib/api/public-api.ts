import axios from "axios";
import { env } from "@/src/lib/config/env";

export const publicApi = axios.create({
  baseURL: env.apiUrl,
  headers: {
    "Content-Type": "application/json",
  },
});
