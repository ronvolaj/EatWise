
// Only codes of food packages count: 8-14 digits, or a product QR code (.../01/<14 digits>).
// QR codes with a website, Wi-Fi password or other text are ignored.
const PRODUCT_CODE = /^\d{8,14}$|\/01\/\d{14}(\/|\?|$)/;
// Looks at the <video> a few times per second and calls onCode once, for the first code it sees.
// Returns a function that stops looking.
export function watchForBarcode(video, onCode) {
    let stopped = false;
    let timer;

    import('barcode-detector/ponyfill')
        .then(({ BarcodeDetector }) => {
            const detector = new BarcodeDetector({
                formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'qr_code']
            });

            async function look() {
                if (stopped) return;
                try {
                    // readyState 2 = the video has an image
                    if (video.readyState >= 2) {
                        const codes = await detector.detect(video);
                        const found = codes.find((code) => PRODUCT_CODE.test(code.rawValue.trim()));
                        if (found && !stopped) {
                            stopped = true;
                            onCode(found.rawValue);
                            return;
                        }
                    }
                } catch (error) {
                    console.error(error);
                }
                timer = setTimeout(look, 200);
            }

            look();
        })
        .catch(console.error);

    return () => {
        stopped = true;
        clearTimeout(timer);
    };
}