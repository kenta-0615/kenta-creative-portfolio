const SQLITE_UTC_TIMESTAMP = /^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2})$/;

/** SQLiteのCURRENT_TIMESTAMPはタイムゾーン表記のないUTCなので、UTCと明示して解釈する。 */
export function parseDatabaseDate(value: string): Date {
  return new Date(value.replace(SQLITE_UTC_TIMESTAMP, "$1T$2Z"));
}

/** サーバーとブラウザのタイムゾーンに関係なく、日本時間の日付を返す。 */
export function formatDatabaseDate(value: string): string {
  return parseDatabaseDate(value).toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo" });
}
