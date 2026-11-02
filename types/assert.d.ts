/**
 * Type-level test helpers, available in every drill file without importing.
 *
 *   type _t = Expect<Equal<typeof x, string>>;
 *
 * `Equal<A, B>` is `true` only when A and B are EXACTLY the same type
 * (so `any` can't sneak through). `Expect<T>` errors unless T is `true`.
 *
 * You don't need to understand how these work yet. By week 9 you will.
 */
type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;

type Expect<T extends true> = T;
