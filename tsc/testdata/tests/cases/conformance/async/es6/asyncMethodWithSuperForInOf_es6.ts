// @target: ES6
// @lib: esnext
// @noEmitHelpers: true
class A {
    get x(): any {
        return 1;
    }
    set x(v: any) {
    }
}

class B extends A {
    async propertyAccessAssignment() {
        for (super.x of [1]) {
        }
    }

    async propertyAccessAssignmentIn() {
        for (super.x in { k: 0 }) {
        }
    }

    async elementAccessAssignment() {
        for (super["x"] of [1]) {
        }
    }

    async readOnly() {
        const a = super.x;
    }
}