export const classifyFailureNode = {
  id: "proc-retry-classifier",
  title: "Transient Error Classifier",
  category: "ai",
  desc: "Identifies 429/503/timeout failures eligible for backoff retry",
  config: "retryable: true"
};
