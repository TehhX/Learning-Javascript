// Single line comment

/*
    Multi
    line
    comment
*/

// Declare, initialize, define variables
{
    var x          // Global scope
    let y          // Local scope
    const g = 9.81 // Immutable

    var j = 2
    let k = "String here."
    console.log(g + ',' +  j + ',' + k)
}

// Print
{
    console.log("Hello, world.")
}

// Operations
{
    // Subtraction
    let minuend = 10
    let subtrahend = 3
    let difference = minuend - subtrahend
    console.log("Difference: " + difference)

    // Exponentiation
    let base = 2
    let exponent = 8
    let max_char = base ** exponent
    console.log("Max character value: " + (max_char - 1))

    // in/de-crementing
    let num = 5
    ++num
    --num
    num++
    num--
    console.log("Number: " + num)

    // String concatenation
    let str1 = "First"
    let str2 = "Second"
    let str3 = "Third"
    let str = str1 + str2
    str += str3
    console.log(str)
}

// String manipulation
{
    let strA = "String"
    let lenA = strA.length
    console.log(strA + " is " + lenA + " chars long. Its last character is '" + strA[lenA - 1] + "'.")

    let strB = 'This string has "quotes" inside it because of single "quotes" that surround it.'
    console.log(strB)
}

// Arrays
{
    let arr = [2, 4, 6]
    for (let i = 0; i < arr.length; ++i)
        console.log(i + 1 + ": " + arr[i])

    console.log()

    let multiArr = [[1, 2, 3], [2, 4, 6], [3, 6, 9]]
    for (let i = 0; i < 3; ++i)
        for (let j = 0; j < 3; ++j)
            console.log(i * 3 + j + ": " + multiArr[i][j] + "\b")
    console.log()
}

// CLI argument parsing
{
    let argument_one = process.argv[2]
    if (argument_one != undefined)
    {
        console.log(`You entered ${argument_one}.`)
    }
}
