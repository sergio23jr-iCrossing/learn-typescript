# Roadmap

Ten weeks, beginner to advanced. Weeks 1–5 are the everyday core, 6–7 apply it to real React and API code, and 8–10 are the advanced type-level tools you see inside libraries.

Move on when you can check every box in the week's "Done when" list (in its `notes.md`).

| Week | Topic | You'll be able to... |
| --- | --- | --- |
| 01 | **Basics:** what TS is, reading errors, primitives, inference, arrays, tuples, objects, functions | Annotate everyday code and read a type error without panicking |
| 02 | **Unions & narrowing:** union and literal types, `typeof`/`in`/equality narrowing, discriminated unions, `any` vs `unknown` vs `never` | Model "it's one of these" data and make TS prove which one you have |
| 03 | **Shaping objects:** `type` vs `interface`, extending and intersections, `readonly`, index signatures, `Record`, structural typing | Design types for real data like players, matches and API responses |
| 04 | **Generics:** generic functions and types, inference, constraints with `extends`, defaults | Write reusable typed helpers, and finally read signatures like `once<Args, R>` |
| 05 | **Type operators & utility types:** `keyof`, `typeof`, indexed access, `Partial`/`Pick`/`Omit`/`ReturnType`..., `as const`, `satisfies` | Derive types from other types instead of rewriting them |
| 06 | **TypeScript with React:** props, children, events, hooks, context, generic components | Type a React codebase cleanly, with no `any` |
| 07 | **Async & data boundaries:** promises, typing `fetch`, `unknown` at the edges, type guards, runtime validation with Zod | Trust data coming from an API instead of hoping it matches |
| 08 | **Mapped & template literal types:** mapped types, modifiers, key remapping, template literals | Generate types from other types, the way libraries do |
| 09 | **Conditional types & `infer`:** conditional and distributive types, `infer`, building your own utilities | Read and write the "scary" types in library source code |
| 10 | **Real-world TS & capstone:** tsconfig strictness, declaration files, typing a JS library, a type-safe API client | Set up and own TypeScript on a real project |

## Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html): the official guide; each week links the matching chapters
- [TypeScript Playground](https://www.typescriptlang.org/play): try a snippet and hover to see types
- [Total TypeScript free tutorials](https://www.totaltypescript.com/tutorials): short exercise-based lessons
- [Type Challenges](https://github.com/type-challenges/type-challenges): type puzzles, great extra practice from week 4 on
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/): for week 6
