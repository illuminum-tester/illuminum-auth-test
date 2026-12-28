// Simulated delays in seconds. Never schedule a fourth attempt.
const delays = [5, 15];

export function simulate(statuses) {
  const attempts = [];
  let time = 0;
  for (const status of statuses) {
    const success = status >= 200 && status < 300;
    const transient = status === 429 || (status >= 500 && status < 600);
    const delay = delays[attempts.length];
    const outcome = success ? "Delivered"
      : !transient ? "Rejected"
      : delay === undefined ? "Retries exhausted"
      : "Retry";
    attempts.push({ status, time, outcome });
    if (outcome !== "Retry") break;
    time += delay;
  }
  return attempts;
}
