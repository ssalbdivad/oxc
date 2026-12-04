const short =
  // an own-line comment before the test stays outside it
  a ? b : c;

x =
  // in an assignment, too
  a ? b : c;

const chain =
  // the chain's first test keeps its consequent on the same line
  a ? b
  : c ? d
  : e;

const parenthesized =
  // a test that breaks takes the parens, not the comment
  someLongConditionName && anotherLongConditionName ? consequentValue : alternateValue;
