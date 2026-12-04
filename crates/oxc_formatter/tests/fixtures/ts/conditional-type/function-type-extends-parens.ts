// Parens only when a constrained `infer` would read the conditional's `extends` as its own
type A<p> = p extends (data: any) => data is infer narrowed ? 1 : 2;
type B<p> = p extends ((data: any) => data is infer narrowed extends string) ? 1 : 2;
type C<p> = p extends (data: any) => data is string ? 1 : 2;
type D<p> = p extends ((data: any) => infer R extends string) ? 1 : 2;
type E<p> = p extends (data: any) => infer R ? 1 : 2;
