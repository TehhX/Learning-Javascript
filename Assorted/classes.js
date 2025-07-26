class Point {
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
    constructor(a, b) {
        this.a = a
        this.b = b
    }

    // Constructor using components
    static components(x1, x2, y1, y2) {
        return new this(new Point(x1, y1), new Point(x2, y2))
    }

    print() {
        this.a.print()
        this.b.print()
    }

    angle() {
        return Math.atan((this.b.y - this.a.y) / (this.b.x - this.a.x))
    }
}

const rad_deg_ratio = 57.29577951308232

function degtorad(d) {
    return r / rad_deg_ratio
}

function radtodeg(r) {
    return r * rad_deg_ratio
}

var l1 = new Line(p1, p2)
var l1_inverse = new Line(p2, p1)
var l2 = Line.components(0, 0, 0, 5)

l1.print()
l1_inverse.print()

console.log(l1.angle())
console.log(l1_inverse.angle())
console.log(radtodeg(l2.angle()))
