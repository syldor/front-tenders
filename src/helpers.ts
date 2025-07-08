import type { BaseString, Project, Subscription, User, Story, Spread } from "@/types";
import { DateTime } from "luxon";
import { SubscriptionStatus } from "./types/enums";

export const landingURLNoSlash = import.meta.env.VITE_APP_LANDING_URL_NO_SLASH;

const isNotNumeric = (n: any): boolean => isNaN(parseFloat(n)) || !isFinite(n);
const separator = / |,/;

export const formatThousands = (n: any, space = false): any => {
  if (isNotNumeric(n)) {
    return n;
  }
  const split = n.toString().split(".");
  let spaced = split[0]
    .toString()
    .split("")
    .reverse()
    .reduce(
      (str: string, char: string, i: number): string =>
        (i + 1) % 3 ? `${str}${char}` : `${str}${char}${space ? " " : ","}`,
      ""
    )
    .split("");

  // remove trailing comma or space if present
  if (spaced[spaced.length - 1].match(separator)) {
    spaced.pop();
  } else if (
    spaced[spaced.length - 1] === "-" &&
    spaced[spaced.length - 2].match(separator)
  ) {
    spaced.splice(-2, 1);
  }

  spaced = spaced.reverse().join("");
  return split[1] ? `${spaced}.${split[1]}` : spaced;
};

// 0-9   | 2dp
// 10-99 | 1dp
// 100+  | 0dp
export const formatDecimalPlaces = (n: any, dp?: number): any => {
  if (isNotNumeric(n)) {
    return n;
  }
  const numericN: number = parseFloat(n);
  if (numericN === 0) {
    return "0";
  }
  if (typeof dp === "number") {
    return numericN.toFixed(dp);
  }

  const abs = Math.abs(numericN);
  if (abs < 10) {
    return numericN.toFixed(2);
  }
  if (abs < 100) {
    return numericN.toFixed(1);
  }
  return `${Math.round(numericN)}`;
};

export const formatNumber = (n: any, dp?: number) =>
  formatThousands(formatDecimalPlaces(n, dp));

export const modify_project = (
  project: Project,
  fn: (t: BaseString) => void
) => {
  const base_strings: BaseString[] = [];
  project.Spreads.forEach((s) => {
    s.Stories.forEach((s) => {
      s.Paragraphs.forEach((p) => {
        p.CharacterGroups.forEach((c) => {
          c.BaseStrings.forEach((b) => {
            fn(b);
            base_strings.push(b);
          });
        });
      });
    });
  });
  return {
    project,
    base_strings,
  };
};

export const formatDate = (date: string | DateTime<true> | DateTime<false>) => {
  if (typeof date === "string" || date instanceof String) {
    return DateTime.fromISO(date as string).toLocaleString(DateTime.DATE_MED);
  } else {
    return date.toLocaleString(DateTime.DATE_MED);
  }
};

export const COMPANY_NAME = "Lao Tenders";
export const CONTACT_INFO = "contact@paper-polyglot.com";

export const getEndPeriod = (subscription: Subscription) => {
  return DateTime.fromISO(subscription.current_period_start).plus({
    [`${subscription.periodicity}s`]: 1,
  });
};

export const getNDaysAgo = (n: number) => {
  return DateTime.local().minus({ days: n }).toFormat('yyyy-MM-dd');
};

export const isValidSubscription = (x: Subscription) =>
  [SubscriptionStatus.ACTIVE, SubscriptionStatus.CANCELED].includes(x.status) &&
  DateTime.now() <= getEndPeriod(x);

export const getActiveSubscriptions = (
  subscriptions: Subscription[] | null
) => {
  return (subscriptions ?? [])?.filter(
    isValidSubscription
  );
};

export const getCurrentSubscriptions = (
  subscriptions?: Subscription[] | null
) => {
  return (subscriptions ?? [])?.filter(
    (x) =>
      [
        SubscriptionStatus.ACTIVE,
        SubscriptionStatus.CANCELED,
        SubscriptionStatus.IN_RENEWAL,
        SubscriptionStatus.PAYMENT_PENDING,
      ].includes(x.status) && DateTime.now() <= getEndPeriod(x)
  );
};

export const capitalizeFirst = (str?: string | null) => {
  if(!str) {
    return '';
  }
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export const formatNumberWithMilleniumPrefixes = (
  n: number | string | null | undefined,
  decimalPrecision?: number,
  formatFn: (x: number, dp?: number) => string = formatNumber
): string => {
  if (n === null || n === undefined || n === '' || isNotNumeric(n)) {
    return '';
  }

  const asNumber = Number(n);
  const milleniumPrefixes = [
    { threshold: 1e9, symbol: 'G' },
    { threshold: 1e6, symbol: 'M' },
    { threshold: 1e3, symbol: 'k' },
  ];

  const absoluteNumber = Math.abs(asNumber);
  const milleniumPrefix = milleniumPrefixes.find(prefix => absoluteNumber >= prefix.threshold);

  if (milleniumPrefix) {
    const roundedNumber = Math.round(asNumber / milleniumPrefix.threshold);
    return `${formatFn(roundedNumber, 0)}${milleniumPrefix.symbol}`;
  }
  return formatFn(asNumber, decimalPrecision);
};

export const getBaseStringsFromSpread = (spread: Spread) =>
  spread.Stories.map((x: Story) =>
    x.Paragraphs.map((x) => x.CharacterGroups.map((x) => x.BaseStrings))
  ).flat(3);

export const getBaseStringsFromProject = (project: Project) =>project.Spreads.map((spread: Spread) =>
  getBaseStringsFromSpread(spread)
).flat(1);
