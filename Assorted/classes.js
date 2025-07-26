class Point {
    x
    y

    constructor(x, y) {
        this.x = x
        this.y = y
    }

    print() {
        console.log("(" + this.x + ", " + this.y + ")")
    }
}

var p1 = new Point(2, 3)
var p2 = new Point(10, 12)

p1.print()
p2.print()

class Line {
    a
    b

    constructor(a, b) {
        this.a = a
        this.b = b
    }

    print() {
        this.a.print()
        this.b.print()
    }

    angle() {
        return Math.atan((this.b.y - this.a.y) / (this.b.x - this.a.x))
    }
}

var l1 = new Line(p1, p2)
var l1_inverse = new Line(p2, p1)

l1.print()
l1_inverse.print()

console.log(l1.angle())
console.log(l1_inverse.angle())
