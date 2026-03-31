export const CONFIG = {
  EXCHANGE: "SEI_V2_YAKA" as const,
  SOURCE: "sei-v2-yaka" as const,
  TYPE: "DEX" as const,
  CHAIN: "sei" as const,
  PORT: parseInt(process.env.PORT || "9708", 10),
  SERVICE_NAME: "GENESIS-INGESTOR-SEI-V2-YAKA",
  API_URL: "https://api.yaka.finance/sei/v1/pools",
  TICKER_URL: "",
  INGESTION_GATE_URL: process.env.INGESTION_GATE_URL || "http://genesis-ingestion-gate:8700/ingest",
  FETCH_TIMEOUT_MS: parseInt(process.env.FETCH_TIMEOUT_MS || "10000", 10),
  VERSION: "2.0.0-sf",
};
