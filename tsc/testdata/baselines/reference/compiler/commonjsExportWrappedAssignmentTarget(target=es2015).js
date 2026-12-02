//// [tests/cases/compiler/commonjsExportWrappedAssignmentTarget.ts] ////

//// [local.ts]
let value: any = 0;
export { value, value as alias };

export function assign(v: any) {
    (value) = v;
    (value as any) = v;
    value! = v;
    (value satisfies any) = v;
    (<any>value) = v;
    (((value as any)! satisfies any)) = v;
}

export function compound(v: any) {
    (value as any) += v;
    (value)! **= v;
    (value satisfies any) &&= v;
    (<any>value) ||= v;
    ((value as any)!) ??= v;
}

export function update() {
    (value)++;
    --(value as any);
    value!++;
    ++(value satisfies any);
    (<any>value)--;
    return [(value)++, --(value as any), value!--, ++(value satisfies any), (<any>value)++];
}

export function destructure(v: any) {
    [(value)] = v;
    ({ k: (value as any) } = v);
    [value!] = v;
    ({ k: (value satisfies any) } = v);
    [<any>value] = v;
    [...(value as any)] = v;
    ({ ...(value as any) } = v);
    ({ k: [(value as any)] } = v);
    [(value as any) = 1] = v;
    return ([(value as any)] = v);
}

export function unexported(value: any, obj: any) {
    (value as any) = 1;
    (value)++;
    [(value)] = [1];
    (obj.value as any) = 1;
    (obj.value)++;
}

//// [direct.ts]
export let value: any = 0;
export { value as alias };

export function assign(v: any) {
    (value) = v;
    (value as any) = v;
    value! = v;
    (value satisfies any) = v;
    (<any>value) = v;
}

export function compound(v: any) {
    (value as any) += v;
    (value)! **= v;
    (value satisfies any) &&= v;
    (<any>value) ||= v;
    ((value as any)!) ??= v;
}

export function update() {
    (value)++;
    --(value as any);
    value!++;
    ++(value satisfies any);
    (<any>value)--;
    return [(value)++, --(value as any), value!--, ++(value satisfies any), (<any>value)++];
}

export function destructure(v: any) {
    [(value)] = v;
    ({ k: (value as any) } = v);
    [value!] = v;
    ({ k: (value satisfies any) } = v);
    [<any>value] = v;
    [...(value as any)] = v;
    ({ ...(value as any) } = v);
    ({ k: [(value as any)] } = v);
    [(value as any) = 1] = v;
    return ([(value as any)] = v);
}


//// [local.js]
"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.alias = exports.value = void 0;
exports.assign = assign;
exports.compound = compound;
exports.update = update;
exports.destructure = destructure;
exports.unexported = unexported;
let value = 0;
exports.value = value;
exports.alias = value;
function assign(v) {
    (value) = v;
    value = v;
    value = v;
    value = v;
    value = v;
    value = v;
}
function compound(v) {
    value += v;
    exports.alias = exports.value = value = Math.pow(value, v);
    value && (exports.alias = exports.value = value = v);
    value || (exports.alias = exports.value = value = v);
    value !== null && value !== void 0 ? value : (exports.alias = exports.value = value = v);
}
function update() {
    (value)++;
    --value;
    value++;
    ++value;
    value--;
    return [(value)++, --value, value--, ++value, value++];
}
function destructure(v) {
    [(value)] = v;
    ({ k: value } = v);
    [value] = v;
    ({ k: value } = v);
    [value] = v;
    [...value] = v;
    (value = __rest(v, []));
    ({ k: [value] } = v);
    [value = 1] = v;
    return ([value] = v);
}
function unexported(value, obj) {
    value = 1;
    (value)++;
    [(value)] = [1];
    obj.value = 1;
    (obj.value)++;
}
//// [direct.js]
"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.alias = exports.value = void 0;
exports.assign = assign;
exports.compound = compound;
exports.update = update;
exports.destructure = destructure;
exports.value = 0;
exports.alias = exports.value;
function assign(v) {
    (exports.value) = v;
    exports.value = v;
    exports.value = v;
    exports.value = v;
    exports.value = v;
}
function compound(v) {
    exports.value += v;
    exports.alias = exports.value = Math.pow(exports.value, v);
    exports.value && (exports.alias = exports.value = v);
    exports.value || (exports.alias = exports.value = v);
    exports.value !== null && exports.value !== void 0 ? exports.value : (exports.alias = exports.value = v);
}
function update() {
    (exports.value)++;
    --exports.value;
    exports.value++;
    ++exports.value;
    exports.value--;
    return [(exports.value)++, --exports.value, exports.value--, ++exports.value, exports.value++];
}
function destructure(v) {
    [(exports.value)] = v;
    ({ k: exports.value } = v);
    [exports.value] = v;
    ({ k: exports.value } = v);
    [exports.value] = v;
    [...exports.value] = v;
    (exports.value = __rest(v, []));
    ({ k: [exports.value] } = v);
    [exports.value = 1] = v;
    return ([exports.value] = v);
}
