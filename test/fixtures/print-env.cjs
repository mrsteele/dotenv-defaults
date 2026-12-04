// Prints the variables the tests look at, as JSON.
process.stdout.write(JSON.stringify({ TEST: process.env.TEST, TEST2: process.env.TEST2 }))
