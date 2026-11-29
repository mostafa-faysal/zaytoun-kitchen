"use client";
import { useMutation } from "@tanstack/react-query";
import { http } from "@/services/http";
import Button from "./Button";

// Calls a real endpoint of this app (Axios + React Query mutation) and shows the raw response.
export default function ApiTester({ method = "GET", path, body }) {
  const run = useMutation({
    mutationFn: () => http.request({ method, url: path.replace(/^\/api/, ""), data: body, validateStatus: () => true }),
  });
  const res = run.data;
  return (
    <div className="border border-base-300 p-4 font-ui text-sm">
      <div className="flex flex-wrap items-center gap-3">
        <span className="badge badge-secondary badge-outline rounded-none">{method}</span>
        <code className="flex-1">{path}</code>
        <Button variant="outline" onClick={() => run.mutate()} disabled={run.isPending}>{run.isPending ? "Running..." : "Try it"}</Button>
      </div>
      {body && <pre className="mt-3 overflow-auto bg-base-200 p-3 text-xs text-info">{JSON.stringify(body, null, 2)}</pre>}
      {res && (
        <pre className="mt-3 max-h-64 overflow-auto bg-base-200 p-3 text-xs text-base-content">
          <span className="text-secondary">HTTP {res.status}</span>{"\n"}{JSON.stringify(res.data, null, 2)}
        </pre>
      )}
    </div>
  );
}
