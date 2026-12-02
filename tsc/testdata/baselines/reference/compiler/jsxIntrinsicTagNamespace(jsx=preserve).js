//// [tests/cases/compiler/jsxIntrinsicTagNamespace.tsx] ////

//// [jsx.d.ts]
declare const React: { createElement(type: any, props: any, ...children: any[]): any };
declare namespace JSX {
    interface Element {}
    interface IntrinsicElements { [tag: string]: any }
}
declare module "react/jsx-runtime" {}

//// [app.tsx]
export namespace App {
    export const label = "Name";
    export const input = "text";
    export const Label = () => null;
    export const components = { Label };
    export const Field = () => <label><input type={input} />{label}<Label></Label><components.Label /></label>;
}

export const label = "Module";
export const Label = () => <label>{label}</label>;

//// [imported.tsx]
import { label, Label } from "./app";
export const field = <label title={label}><Label /></label>;

//// [merged1.tsx]
namespace Merged {
    export const label = "Name";
    export const input = "text";
    export const Label = () => null;
}

//// [merged2.tsx]
namespace Merged {
    export const Field = () => <label><input type={input} />{label}<Label /></label>;
}


//// [app.jsx]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Label = exports.label = exports.App = void 0;
var App;
(function (App) {
    App.label = "Name";
    App.input = "text";
    App.Label = () => null;
    App.components = { Label: App.Label };
    App.Field = () => <App.label><App.input type={App.input}/>{App.label}<App.Label></App.Label><App.components.Label /></App.label>;
})(App || (exports.App = App = {}));
exports.label = "Module";
const Label = () => <exports.label>{exports.label}</exports.label>;
exports.Label = Label;
//// [imported.jsx]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.field = void 0;
const app_1 = require("./app");
exports.field = <app_1.label title={app_1.label}><app_1.Label /></app_1.label>;
//// [merged1.jsx]
"use strict";
var Merged;
(function (Merged) {
    Merged.label = "Name";
    Merged.input = "text";
    Merged.Label = () => null;
})(Merged || (Merged = {}));
//// [merged2.jsx]
"use strict";
var Merged;
(function (Merged) {
    Merged.Field = () => <Merged.label><Merged.input type={Merged.input}/>{Merged.label}<Merged.Label /></Merged.label>;
})(Merged || (Merged = {}));
