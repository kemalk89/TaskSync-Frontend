/**
 * Provides a safe way to parse JSON responses from fetch API calls without risking unhandled exceptions
 * when the response body is not valid JSON.
 */
export const tryJson = async (response: Response) => {
  const text = await response.text();
  try {
    const json = await response.json();
    return json;
  } catch {
    return text;
  }
};
