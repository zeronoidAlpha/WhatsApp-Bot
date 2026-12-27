const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// Menggunakan LocalAuth agar sesi login tersimpan (tidak perlu scan QR berulang kali)
const client = new Client({
    authStrategy: new LocalAuth()
});

// Menampilkan QR Code di terminal
client.on('qr', (qr) => {
    console.log('Silakan scan QR Code di bawah ini menggunakan WhatsApp Anda:');
    qrcode.generate(qr, { small: true });
});

// Log ketika bot berhasil terhubung
client.on('ready', () => {
    console.log('Client siap! Bot WhatsApp sudah berjalan.');
});

// Logika membalas pesan
client.on('message', async (message) => {
    const text = message.body.toLowerCase();

    if (text === '!ping') {
        await message.reply('Pong! Bot aktif.');
    } else if (text === '!info') {
        await message.reply('Halo! Ini adalah bot WhatsApp sederhana berbasis Node.js.');
    }
});

client.initialize();
