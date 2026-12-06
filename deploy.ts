import { webhookCallback } from "grammy";
import { bot } from "./src";

if (!process.env.WEBHOOK_SECRET) throw new Error("WEBHOOK_SECRET is not set");

export default {
  async fetch(request: Request) {
    return await webhookCallback(bot, "cloudflare-mod", {
      secretToken: process.env.WEBHOOK_SECRET,
    })(request);
  },
};
