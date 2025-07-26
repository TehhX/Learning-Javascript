// Returns X + Y
function add(x, y) {
    return x + y
}

// Returns 1 + 2 + {...} + x
function sumTo(x) {
    if (x == 1)
        return 1
    else
        return x + sumTo(x - 1)
}

console.log("5 + 6 is " + add(5, 6))

console.log("Sum from 0 to 50: " + sumTo(50))
