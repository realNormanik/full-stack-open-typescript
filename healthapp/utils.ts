export const isNotNumber = (argument: unknown): boolean =>
  argument === "" || isNaN(Number(argument));

export const parseNumbers = (args: string[]): number[] =>
  args.map((arg) => {
    if (isNotNumber(arg)) {
      throw new Error(`Provided value is not a number: ${arg}`);
    };

    return Number(arg);
  });
