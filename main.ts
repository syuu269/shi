function パターン1 (数値: number) {
    if (数値 == 0) {
        basic.showLeds(`
            . . . . #
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    }
    if (数値 == 1) {
        basic.showLeds(`
            . . . . .
            . . . # .
            . . . . .
            . . . . .
            . . . . .
            `)
    }
    if (数値 == 2) {
        basic.showLeds(`
            # . # . .
            . . . . .
            . . . # .
            . . . . .
            . . . . .
            `)
    }
    if (数値 == 3) {
        basic.showLeds(`
            # . # . .
            . . . . .
            . . . # .
            . . . . .
            . . . . .
            `)
    }
    if (数値 == 4) {
        basic.showLeds(`
            . . . . .
            . . . . .
            # . # . .
            . . . . .
            . . . . .
            `)
    }
    if (数値 == 5) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            # . # . .
            . . . . .
            `)
    }
    if (数値 == 6) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    }
}
input.onButtonPressed(Button.A, function () {
    if (スピード < 1000) {
        スピード += 100
    }
})
input.onButtonPressed(Button.B, function () {
    if (スピード < 1000) {
        スピード += -100
    }
})
let スピード = 0
let Aよこ = 1
スピード += 500
スピード = 0
led.plot(Aよこ, 4)
