type States = "ready" | "running" | "finish";
let state: States = "ready"

let start: number
let gameStarted: boolean = false

radio.setFrequencyBand(13)
radio.setTransmitPower(4)
radio.setGroup(46)




basic.forever(function() {
    if (radio.onReceivedValue(function (name: "Started", value: number) {
        input.onButtonPressed(Button.B, function() {
            basic.showNumber(value)
    })
    }