'use client';

import React, { useState } from 'react';
import { SimliAvatar } from '@/components/simli/SimliAvatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Calendar, Link as LinkIcon, CheckCircle, ArrowRight, Video } from 'lucide-react';

export default function SalesPage() {
  const [showAvatar, setShowAvatar] = useState(false);

  const handleTranscriptUpdate = async (newMessage: string) => {
    // In a real app, we might buffer this or send on session end
    // For now, we'll just log it or send to our proxy
    try {
      await fetch('/api/n8n', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript: newMessage, sessionId: 'demo-session' }),
      });
    } catch (e) {
      console.error("Failed to send to n8n", e);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-2xl text-primary flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white text-sm">S</div>
            SimliSales
          </div>
          <Button variant="outline" className="rounded-full">Giriş Yap</Button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {!showAvatar ? (
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                <CheckCircle className="w-4 h-4" />
                AI Satış Asistanı Yayında
              </div>
              <h1 className="text-6xl font-bold tracking-tight text-slate-900 leading-tight">
                Satışlarınızı <span className="text-primary">AI Avatar</span> ile Kapatın
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Müşterilerinizle 7/24 konuşan, onları eğittiğiniz şekilde ikna eden ve toplantılarınızı yöneten yapay zeka asistanınızla tanışın.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => setShowAvatar(true)} className="h-14 px-8 text-lg rounded-xl shadow-lg shadow-primary/20">
                  Hemen Dene <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-xl">
                  Demo Randevusu Al
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-6 pt-8">
                <div className="flex items-center gap-3 text-slate-600">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>Otomatik Randevu</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <LinkIcon className="w-5 h-5 text-primary" />
                  <span>n8n Entegrasyonu</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-50" />
              <Card className="relative overflow-hidden border-0 shadow-2xl rounded-3xl aspect-[4/5] bg-slate-900 flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto animate-pulse">
                    <Video className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-white text-xl font-semibold">AI Avatar Önizleme</h3>
                  <p className="text-slate-400">Toplantıyı başlattığınızda avatarınız burada görünecek.</p>
                </div>
              </Card>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <Button variant="ghost" onClick={() => setShowAvatar(false)} className="text-slate-600">
                ← Geri Dön
              </Button>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Canlı Toplantı Odası
              </div>
            </div>
            <SimliAvatar 
              apiKey={process.env.NEXT_PUBLIC_SIMLI_API_KEY || ''} 
              faceId={process.env.NEXT_PUBLIC_SIMLI_FACE_ID || ''}
              onTranscriptUpdate={handleTranscriptUpdate}
            />
          </div>
        )}
      </div>
    </main>
  );
}
