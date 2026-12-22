let notify = null;
let read_write = null;

async function start() {
    const device = await navigator.bluetooth.requestDevice({
        filters: [{
            namePrefix: "MELK"
        }],
        optionalServices: [0xFFF0]
    });

    document.onclick = null;

    const server = await device.gatt.connect();
    
    const service = await server.getPrimaryService(0xFFF0);
    notify = await service.getCharacteristic(0xFFF3);
    read_write = await service.getCharacteristic(0xFFF3);

    update();
}

async function update() {
    if (iscolor.checked) {
        const r = parseInt(color.value.substr(1, 2), 16);
        const g = parseInt(color.value.substr(3, 2), 16);
        const b = parseInt(color.value.substr(5, 2), 16);
        await read_write.writeValueWithoutResponse(new Uint8Array([0x7E, 0x00, 0x05, 0x03, r, g, b, 0x00, 0xEF]));

        const pct = brightness.value;
        await read_write.writeValueWithoutResponse(new Uint8Array([0x7E, 0x00, 0x01, pct, 0x03, 0x00, 0x00, 0x00, 0xEF]));
    }
    requestAnimationFrame(update);
}

effect.onchange = async () => {
    read_write.writeValueWithoutResponse(new Uint8Array([0x7E, 0x00, 0x03, effect.value & 0xFF, 0x03, 0x00, 0x00, 0x00, 0xEF]));
}

document.onclick = start;