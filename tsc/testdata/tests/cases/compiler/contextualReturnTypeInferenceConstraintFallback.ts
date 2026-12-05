// @strict: true
// @noEmit: true

// A nested generic call whose contextual type is a large union that fails the type parameter's
// constraint (it includes null). Inferences from that contextual type should fall back to the
// constraint instead of keeping every constituent that satisfies it.

interface Ref<T> {
    unwrap(): T;
}
type Loose<T> = T | Ref<T> | EntityData<T>;
type DataProp<T> = T extends Ref<infer U> ? Loose<U> : T;
type EntityData<T> = { [K in keyof T]?: DataProp<NonNullable<T[K]>> | Extract<T[K], null | undefined> };
type RequiredData<T> =
    & { [K in keyof T as undefined extends T[K] ? never : K]: DataProp<NonNullable<T[K]>> | Extract<T[K], null> }
    & EntityData<T>;
type IsSubset<T, U> = keyof U extends keyof T ? {} : { [K in keyof U as K extends keyof T ? never : K]: never };

declare function create<E extends object, D extends RequiredData<E> = RequiredData<E>>(
    type: new () => E,
    data: D & IsSubset<RequiredData<E>, D>,
): E;

class Item0 {
    id!: number;
    title0!: string;
    owner!: Ref<User> | null;
}
class Item1 {
    id!: number;
    title1!: string;
    owner!: Ref<User> | null;
}
class Item2 {
    id!: number;
    title2!: string;
    owner!: Ref<User> | null;
}
class Item3 {
    id!: number;
    title3!: string;
    owner!: Ref<User> | null;
}
class Item4 {
    id!: number;
    title4!: string;
    owner!: Ref<User> | null;
}
class Item5 {
    id!: number;
    title5!: string;
    owner!: Ref<User> | null;
}
class User {
    id!: string;
    name!: string;
}
class Bookmark {
    id!: number;
    target!: Ref<Item0> | Ref<Item1> | Ref<Item2> | Ref<Item3> | Ref<Item4> | Ref<Item5> | null;
}

create(Bookmark, { id: 1, target: create(Item0, { id: 1, title0: "a", owner: null }) });
