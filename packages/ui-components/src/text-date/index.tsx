import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { useTranslation } from "../i18n";
import { SUPPORTED_LANGUAGES } from "../i18n/constants";

import "dayjs/locale/de";
import "dayjs/locale/tr";

dayjs.extend(relativeTime);

type Props = {
  date?: string | Date;
  mode?: "full" | "short";
};

/**
 * Mode full = Donnerstag, 25. September 2025 um 12:37
 * Mode short = 25.09.2025, 12:05:10
 */
export const TextDate = ({ date, mode = "full" }: Props) => {
  const { t, currentLanguage } = useTranslation();

  if (date === undefined) {
    return <span>{t("common.unknown")}</span>;
  }

  const locale =
    currentLanguage === "de"
      ? "de-DE"
      : currentLanguage === "tr"
        ? "tr-TR"
        : "en-GB";

  const _date = typeof date === "string" ? new Date(date) : date;
  const formatted = new Intl.DateTimeFormat(locale, {
    timeStyle: "medium",
    dateStyle: "medium",
  }).format(_date);

  let displayedText = new Intl.DateTimeFormat(locale, {
    timeStyle: "short",
    dateStyle: "full",
  }).format(_date);

  if (mode === "short") {
    displayedText = formatted;
  }

  return <span title={formatted}>{displayedText}</span>;
};

export const TextDateRelative = ({
  date,
}: {
  date?: string | number | null | Date;
}) => {
  const { currentLanguage } = useTranslation();

  if (date === undefined) {
    return <span>-</span>;
  }

  if (SUPPORTED_LANGUAGES.includes(currentLanguage)) {
    dayjs.locale(currentLanguage);
  }

  const parsedDate = dayjs(date);

  // pass "undefined" to use the resolved locale of the browser
  const tooltip = new Intl.DateTimeFormat(undefined, {
    timeStyle: "medium",
    dateStyle: "medium",
  }).format(parsedDate.toDate());

  return (
    <time dateTime={parsedDate.toISOString()} title={tooltip}>
      {parsedDate.fromNow()}
    </time>
  );
};
