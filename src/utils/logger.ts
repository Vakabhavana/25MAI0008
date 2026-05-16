export const logger = (
  type: string,
  message: string,
  data?: any
) => {
  console.log(
    `[${type}] ${message}`,
    data || ""
  );
};