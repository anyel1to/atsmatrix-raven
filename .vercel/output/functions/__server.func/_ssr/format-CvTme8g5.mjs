import { n as format, t as formatDistanceToNowStrict } from "../_libs/date-fns.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/format-CvTme8g5.js
function timeAgo(ts) {
	return formatDistanceToNowStrict(ts, { addSuffix: true });
}
function timeStamp(ts) {
	return format(ts, "MMM d, HH:mm:ss");
}
//#endregion
export { timeStamp as n, timeAgo as t };
