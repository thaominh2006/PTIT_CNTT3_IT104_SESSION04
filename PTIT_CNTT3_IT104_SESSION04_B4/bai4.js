"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let value = "demo123";
function checkString(value) {
    if (typeof value === "string") {
        return `${value.length} ky tu`;
    }
    else if (typeof value === "number") {
        if (value % 2 === 0) {
            return "Dayla so chan";
        }
        else {
            return "Day la so le";
        }
    }
}
console.log(checkString(value));
//# sourceMappingURL=bai4.js.map