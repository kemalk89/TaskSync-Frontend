import "server-only";

import { ApiResponse } from "@app/api";
import { getCurrentLanguage, getDictionary } from "../dictionaries";

type Props<T> = {
  response: ApiResponse<T>;
};

/**
 * A server-only component to render an error while fetching data
 * server-side in App Router Pages.
 */
export const DataFetchingError = async <T,>({ response }: Props<T>) => {
  const lang = await getCurrentLanguage();
  const dict = await getDictionary(lang);

  if (response.statusCode === 401) {
    return <div>{dict.common.unauthorized}</div>;
  }

  return (
    <div>
      {dict.common.errorCallingBackend.replace(
        "{statusCode}",
        String(response.statusCode),
      )}
    </div>
  );
};
