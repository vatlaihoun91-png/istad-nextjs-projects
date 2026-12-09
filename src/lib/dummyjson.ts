export const DUMMYJSON_BASE_URL = (
  process.env.NEXT_PUBLIC_DUMMY_BASE_URL ?? "https://dummyjson.com"
).replace(/\/+$/, "");