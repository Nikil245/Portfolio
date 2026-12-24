export const fields = { name: 90, email: 254, subject: 150, message: 3500 };
export type Message = Record<keyof typeof fields, string>;
export function validMessage(data: unknown): data is Message {
  if (!data || typeof data !== "object") return false;
  const m = data as Message;
  return (
    (Object.keys(fields) as (keyof Message)[]).every(
      (k) =>
        typeof m[k] === "string" &&
        !!m[k].trim() &&
        m[k].length <= fields[k] &&
        (k === "message" || !/[\r\n]/.test(m[k])),
    ) && /^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(m.email)
  );
}
export function body(m: Message) {
  return m.message + "\n\n" + m.name + "\n" + m.email;
}
