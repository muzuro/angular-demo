function throwError(reason: string): never {
  throw new Error(reason);
}

function checkStatus(status: "active" | "inactive" ): void {
  if (status === "active") {
    return;
  }
  if (status === "inactive") {
    return;
  }

  const unreachable: never = status;
}

function logMessage(message: string): void {
  console.log("Log:", message);
  return undefined;
}

const res = logMessage("hello");

