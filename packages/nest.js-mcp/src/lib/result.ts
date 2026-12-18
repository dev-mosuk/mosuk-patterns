export function mcpText(text: string, extra?: Record<string, unknown>) {
  return {
    content: [{ type: 'text' as const, text }],
    ...(extra ? { structuredContent: extra } : {}),
  };
}

export function mcpError(payload: Record<string, unknown>) {
  return {
    isError: true as const,
    content: [
      { type: 'text' as const, text: JSON.stringify(payload, null, 2) },
    ],
  };
}
