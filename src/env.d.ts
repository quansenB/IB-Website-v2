/// <reference types="astro/client" />

type D1Result = {
  success: boolean;
};

type D1PreparedStatement = {
  bind: (...values: unknown[]) => D1PreparedStatement;
  run: () => Promise<D1Result>;
};

type D1Database = {
  prepare: (query: string) => D1PreparedStatement;
};

type RuntimeEnv = {
  DB?: D1Database;
  CONVERTKIT_API_KEY?: string;
  CONVERTKIT_FORM_ID?: string;
  CONVERTKIT_WEBHOOK_SECRET?: string;
  FACEBOOK_PIXEL_ID?: string;
  FACEBOOK_ACCESS_TOKEN?: string;
  SITE_BASE_URL?: string;
};

declare namespace App {
  interface Locals {
    runtime?: {
      env?: RuntimeEnv;
    };
  }
}
