import "server-only";

import { ApiResponse } from "@app/api";

type Props<T> = {
  response: ApiResponse<T>;
};

/**
 * A server-only component to render an error while fetching data
 * server-side in App Router Pages.
 */
export const DataFetchingError = <T,>({ response }: Props<T>) => {
  if (response.statusCode === 401) {
    return <div>Unauthorized</div>;
  }

  return (
    <div>Error calling backend service. Status Code: {response.statusCode}</div>
  );
};
