//// [tests/cases/compiler/noUnusedLocals_selfReference_inStaticBlock.ts] ////

//// [noUnusedLocals_selfReference_inStaticBlock.ts]
export {};

class UsedInStaticBlock {
    static {
        new UsedInStaticBlock();
    }
}

class UsedInNestedBlock {
    static {
        if (true) {
            new UsedInNestedBlock();
        }
    }
}

class StillUnusedInMethod {
    m() {
        StillUnusedInMethod;
    }
}

//// [noUnusedLocals_selfReference_inStaticBlock.js]
class UsedInStaticBlock {
    static {
        new UsedInStaticBlock();
    }
}
class UsedInNestedBlock {
    static {
        if (true) {
            new UsedInNestedBlock();
        }
    }
}
class StillUnusedInMethod {
    m() {
        StillUnusedInMethod;
    }
}
export {};
