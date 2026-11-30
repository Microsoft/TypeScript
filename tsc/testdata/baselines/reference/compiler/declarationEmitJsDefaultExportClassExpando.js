//// [tests/cases/compiler/declarationEmitJsDefaultExportClassExpando.ts] ////

//// [holidays.js]
export default class Holidays {
  constructor(country) {
    this.country = Holidays.normalize(country)
  }
}

Holidays.normalize = function (country) {
  return country.toUpperCase()
}

//// [alias.js]
function helper() {}

export default class Aliased {}

Aliased.helper = helper

//// [base.js]
function mixin(Base) {
  return class extends Base {}
}

class Root {}

export default class Derived extends mixin(Root) {}

Derived.version = 1

//// [main.js]
import Holidays from "./holidays.js"
import Aliased from "./alias.js"
import Derived from "./base.js"

Holidays.normalize("us")
Aliased.helper()
Derived.version




//// [holidays.d.ts]
export default class Holidays {
    country: any;
    constructor(country: any);
}
export default namespace Holidays {
    var normalize: (country: any) => any;
}
//// [alias.d.ts]
declare function helper(): void;
export default class Aliased {
}
export default namespace Aliased {
    export { helper };
}
export {};
//// [base.d.ts]
declare const Derived_base: {
    new (): {
        [x: string]: any;
    };
    [x: string]: any;
};
export default class Derived extends Derived_base {
}
export default namespace Derived {
    var version: number;
}
export {};
//// [main.d.ts]
export {};


//// [DtsFileErrors]


out/alias.d.ts(2,22): error TS2528: A module cannot have multiple default exports.
out/alias.d.ts(4,16): error TS2304: Cannot find name 'namespace'.
out/alias.d.ts(4,16): error TS2528: A module cannot have multiple default exports.
out/alias.d.ts(4,26): error TS1005: ';' expected.
out/base.d.ts(7,22): error TS2528: A module cannot have multiple default exports.
out/base.d.ts(9,16): error TS2304: Cannot find name 'namespace'.
out/base.d.ts(9,16): error TS2528: A module cannot have multiple default exports.
out/base.d.ts(9,26): error TS1005: ';' expected.
out/holidays.d.ts(1,22): error TS2528: A module cannot have multiple default exports.
out/holidays.d.ts(5,16): error TS2304: Cannot find name 'namespace'.
out/holidays.d.ts(5,16): error TS2528: A module cannot have multiple default exports.
out/holidays.d.ts(5,26): error TS1005: ';' expected.


==== out/holidays.d.ts (4 errors) ====
    export default class Holidays {
                         ~~~~~~~~
!!! error TS2528: A module cannot have multiple default exports.
!!! related TS2753 out/holidays.d.ts:5:16: Another export default is here.
        country: any;
        constructor(country: any);
    }
    export default namespace Holidays {
                   ~~~~~~~~~
!!! error TS2304: Cannot find name 'namespace'.
                   ~~~~~~~~~
!!! error TS2528: A module cannot have multiple default exports.
!!! related TS2752 out/holidays.d.ts:1:22: The first export default is here.
                             ~~~~~~~~
!!! error TS1005: ';' expected.
        var normalize: (country: any) => any;
    }
    
==== out/alias.d.ts (4 errors) ====
    declare function helper(): void;
    export default class Aliased {
                         ~~~~~~~
!!! error TS2528: A module cannot have multiple default exports.
!!! related TS2753 out/alias.d.ts:4:16: Another export default is here.
    }
    export default namespace Aliased {
                   ~~~~~~~~~
!!! error TS2304: Cannot find name 'namespace'.
                   ~~~~~~~~~
!!! error TS2528: A module cannot have multiple default exports.
!!! related TS2752 out/alias.d.ts:2:22: The first export default is here.
                             ~~~~~~~
!!! error TS1005: ';' expected.
        export { helper };
    }
    export {};
    
==== out/base.d.ts (4 errors) ====
    declare const Derived_base: {
        new (): {
            [x: string]: any;
        };
        [x: string]: any;
    };
    export default class Derived extends Derived_base {
                         ~~~~~~~
!!! error TS2528: A module cannot have multiple default exports.
!!! related TS2753 out/base.d.ts:9:16: Another export default is here.
    }
    export default namespace Derived {
                   ~~~~~~~~~
!!! error TS2304: Cannot find name 'namespace'.
                   ~~~~~~~~~
!!! error TS2528: A module cannot have multiple default exports.
!!! related TS2752 out/base.d.ts:7:22: The first export default is here.
                             ~~~~~~~
!!! error TS1005: ';' expected.
        var version: number;
    }
    export {};
    
==== out/main.d.ts (0 errors) ====
    export {};
    