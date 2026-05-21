export async function initializeOffice() {
    return new Promise((resolve, reject) => {
        if (typeof window === 'undefined') {
            reject('Window not available');
            return;
        }

        // already loaded
        if (window.Office && window.Word) {
            window.Office.onReady(() => {
                resolve(true);
            });

            return;
        }

        const existingScript = document.getElementById('officejs');

        if (existingScript) {
            return;
        }

        const script = document.createElement('script');

        script.id = 'officejs';

        script.src =
            'https://appsforoffice.microsoft.com/lib/1/hosted/office.js';

        script.onload = () => {
            window.Office.onReady(() => {
                resolve(true);
            });
        };

        script.onerror = () => {
            reject('Failed to load Office.js');
        };

        document.body.appendChild(script);
    });
}

export async function getSelectedText() {
    return window.Word.run(async (context) => {
        const range = context.document.getSelection();

        range.load('text');

        await context.sync();

        return range.text;
    });
}

export async function replaceSelectedText(text) {
    return window.Word.run(async (context) => {
        const range = context.document.getSelection();

        range.insertText(
            text,
            window.Word.InsertLocation.replace
        );

        await context.sync();
    });
}