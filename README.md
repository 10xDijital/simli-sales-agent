# Simli AI Sales Agent Integration

Bu proje, Simli.com AI Avatar'ını n8n ile entegre ederek satış toplantılarını otomatize eder.

## Özellikler
- **Canlı AI Avatar**: Simli.com üzerinden görüntülü konuşma.
- **n8n Entegrasyonu**: Konuşma dökümlerini (transcript) anlık olarak n8n webhook'una gönderir.
- **Telegram/WhatsApp Bildirimi**: n8n üzerinden dökümleri istediğiniz platforma iletebilirsiniz.
- **Modern UI**: shadcn/ui ve Tailwind CSS ile hazırlanmış satış odaklı arayüz.

## Kurulum

1. Bağımlılıkları yükleyin:
   ```bash
   bun install
   ```

2. `.env.local` dosyasını oluşturun ve gerekli anahtarları ekleyin:
   ```env
   NEXT_PUBLIC_SIMLI_API_KEY=your_simli_api_key
   NEXT_PUBLIC_SIMLI_FACE_ID=your_face_id
   N8N_WEBHOOK_URL=your_n8n_webhook_url
   ```

3. Uygulamayı çalıştırın:
   ```bash
   bun dev
   ```

## n8n Workflow Kurulumu
1. n8n'de bir **Webhook** node'u oluşturun (HTTP Method: POST).
2. Webhook URL'ini `.env.local` dosyasına ekleyin.
3. Webhook'tan sonra bir **Telegram** veya **WhatsApp** node'u ekleyerek gelen `transcript` verisini kendinize gönderin.
