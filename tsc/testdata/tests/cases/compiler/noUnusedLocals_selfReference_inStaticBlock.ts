// @target: esnext
// @noUnusedLocals: true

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