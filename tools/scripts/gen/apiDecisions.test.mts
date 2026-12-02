import assert from "node:assert/strict";
import { test } from "node:test";
import {
    checkAPIDecisions,
    parseAPIDecisions,
} from "./apiDecisions.mts";

const header = "| Old API | Decision | New API | Notes |\n| --- | --- | --- | --- |\n";

test("API decisions preserve mappings, statuses, and escaped Markdown notes", () => {
    const decisions = parseAPIDecisions(
        "# API decisions\n\n" + header
            + "| `TypeChecker.symbolToString` | mapped | `Checker.symbolToString` | Use the current signature. |\n"
            + "| `NodeFactory.createAdd` | low priority | | Use `a \\| b`; path C:\\\\src. |\n"
            + "| `Type.isClass` | omitted | | Unsound narrowing. |\n",
    );
    assert.deepEqual(decisions.get("TypeChecker.symbolToString"), {
        decision: "mapped",
        target: "Checker.symbolToString",
        notes: "Use the current signature.",
    });
    assert.deepEqual(decisions.get("NodeFactory.createAdd"), {
        decision: "low priority",
        target: "",
        notes: "Use `a | b`; path C:\\src.",
    });
    assert.equal(decisions.get("Type.isClass")?.decision, "omitted");
});

test("API decision tables tolerate alignment and Windows line endings", () => {
    const decisions = parseAPIDecisions(
        "| Old API       | Decision | New API | Notes |\r\n"
            + "| :------------ | :------: | ------: | ----- |\r\n"
            + "| `Type.isClass` | omitted | | |\r\n",
    );
    assert.equal(decisions.get("Type.isClass")?.decision, "omitted");
});

test("API decisions reject duplicates, invalid decisions, and malformed mappings", () => {
    for (
        const [rows, message] of [
            [
                "| `Type.isClass` | omitted | | |\n| `Type.isClass` | low priority | | |",
                /line 4: Duplicate API decision for Type.isClass/,
            ],
            ["| `Type.isClass` | unknown | | |", /line 3: Invalid decision/],
            ["| `Type.isClass` | investigate | | |", /line 3: Invalid decision/],
            ["| `Type.isClass` | implement | | |", /line 3: Invalid decision/],
            ["| `Type.isClass` | mapped | | |", /line 3: A mapped API requires a target/],
            ["| `Type.isClass` | mapped | `not a reference` | |", /line 3: Invalid new API/],
            ["| `not a reference` | omitted | | |", /line 3: Invalid old API/],
            ["| `Type.isClass` | omitted | unescaped | pipe | extra |", /line 3: Expected four cells/],
        ]
    ) {
        assert.throws(() => parseAPIDecisions(header + rows), message);
    }
    assert.throws(() => parseAPIDecisions("# Missing table\n"), /Missing API decisions table/);
    assert.throws(() => parseAPIDecisions(header + "not a table row"), /line 3: Expected a table row/);
});

test("API decision checks reject all newly available counterparts without changing decisions", () => {
    const decisions = parseAPIDecisions(
        header
            + "| `Old.pending` | low priority | | |\n"
            + "| `Old.removed` | omitted | | |\n"
            + "| `Old.renamed` | mapped | `Other.replacement` | |\n",
    );
    const oldAPI = new Map([["Old", new Set(["pending", "removed", "renamed"])]]);
    const newAPI = new Map([
        ["New", new Set(["pending", "removed", "renamed"])],
        ["Other", new Set(["replacement"])],
    ]);
    assert.throws(() => checkAPIDecisions(decisions, oldAPI, newAPI, new Map([["Old", ["New", "Other"]]])), {
        message: "Conflicting API decisions in apiDecisions.md; delete the conflicting rows:\n"
            + "- Old.pending: low priority decision has a same-name counterpart New.pending.\n"
            + "- Old.removed: omitted decision has a same-name counterpart New.removed.",
    });
    assert.equal(decisions.get("Old.pending")?.decision, "low priority");
});

test("API decision checks validate references, including property targets and shared counterparts", () => {
    const decisions = parseAPIDecisions(
        header
            + "| `Old.missing` | omitted | | |\n"
            + "| `Old.renamed` | mapped | `New.missing` | |\n"
            + "| `Old.property` | mapped | `New.value` | |\n"
            + "| `Old.second` | mapped | `New.value` | |\n"
            + "| `Old.pending` | low priority | | |\n"
            + "| `Old.nested` | mapped | `New.value.missing` | |\n"
            + "| `Absent.member` | mapped | `Gone.member` | |\n",
    );
    const oldAPI = new Map([["Old", new Set(["renamed", "property", "second", "pending", "nested"])]]);
    const newAPI = new Map([["New", new Set(["value"])]]);
    assert.throws(() => checkAPIDecisions(decisions, oldAPI, newAPI, new Map([["Old", "New"]])), {
        message: "Conflicting API decisions in apiDecisions.md; delete the conflicting rows:\n"
            + "- Old.missing: old API reference no longer exists in the inventory.\n"
            + "- Old.renamed: mapped target New.missing no longer exists in the public API.\n"
            + "- Old.nested: mapped target New.value.missing no longer exists in the public API.\n"
            + "- Absent.member: old API reference no longer exists in the inventory.\n"
            + "- Absent.member: mapped target Gone.member no longer exists in the public API.",
    });
    for (const reference of ["Old.missing", "Old.renamed", "Old.nested", "Absent.member"]) decisions.delete(reference);
    assert.doesNotThrow(() => checkAPIDecisions(decisions, oldAPI, newAPI, new Map([["Old", "New"]])));
});
