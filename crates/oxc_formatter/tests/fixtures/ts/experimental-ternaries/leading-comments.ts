type ParseEscapedChar<char extends string> =
  // an own-line comment before the check type stays outside the chain
  char extends ClassChar | "s" ? string
  : char extends "d" ? `${number}`
  : never;

type ExtractParameters<k> =
  // a non-chain conditional that fits stays on one line
  k extends `${string}<${infer params}>` ? ParameterString<params> : never;
