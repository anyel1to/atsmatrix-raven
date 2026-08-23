import { formatDistanceToNowStrict, format } from "date-fns";
import { formatPlate } from "./utils";

export function timeAgo(ts: number) {
  return formatDistanceToNowStrict(ts, { addSuffix: true });
}

export function timeStamp(ts: number) {
  return format(ts, "MMM d, HH:mm:ss");
}

export function clockNow() {
  return format(new Date(), "HH:mm:ss");
}

export { formatPlate };
