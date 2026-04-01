const size = 5;

console.log("Retângulo completo:");
for (let i = 0; i < size; i++) {
    console.log("*".repeat(size));
}

console.log("\nDiagonal superior direita:");
for (let i = 0; i < size; i++) {
    // i spaces followed by (size - i) stars
    console.log(" ".repeat(i) + "*".repeat(size - i));
}
