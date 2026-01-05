'use client';

import React, { useRef, useEffect, useState } from 'react';
import { SimliClient } from 'simli-client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Mic, MicOff, Video, VideoOff, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SimliAvatar = ({ apiKey, faceId, onTranscriptUpdate }: any) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const simliClientRef = useRef<any>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [transcript, setTranscript] = useState<string[]>([]);

  useEffect(() => {
    if (apiKey && faceId && videoRef.current && audioRef.current) {
      try {
        const client = new SimliClient();
        
        // @ts-ignore
        client.Initialize({
          apiKey: apiKey,
          faceID: faceId,
          handleSilence: true,
          maxSessionLength: 3600,
          maxIdleTime: 600,
          session_token: "",
          videoRef: videoRef.current,
          audioRef: audioRef.current,
          enableConsoleLogs: true,
          SimliURL: "https://api.simli.ai",
          maxRetryAttempts: 100,
          retryDelay_ms: 2000,
          videoReceivedTimeout: 15000,
          enableSFU: true,
          model: "fasttalk"
        });
        
        simliClientRef.current = client;
      } catch (error) {
        console.error("Simli init error:", error);
      }
    }

    return () => {
      if (simliClientRef.current) {
        simliClientRef.current.close();
      }
    };
  }, [apiKey, faceId]);

  const startConnection = async () => {
    try {
      if (simliClientRef.current) {
        await simliClientRef.current.start();
        setIsConnected(true);
        const welcome = "[AI]: Merhaba! Ben satış asistanınız. Size nasıl yardımcı olabilirim?";
        setTranscript(prev => [...prev, welcome]);
        onTranscriptUpdate?.(welcome);
      }
    } catch (error) {
      console.error("Start error:", error);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full max-w-4xl mx-auto">
      <div className="relative aspect-video bg-slate-900 rounded-2xl overflow-hidden border-4 border-slate-800 shadow-2xl">
        <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
        <audio ref={audioRef} autoPlay />
        
        {!isConnected && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm">
            <Button size="lg" onClick={startConnection} className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-xl rounded-full shadow-xl transition-all hover:scale-105">
              Satış Toplantısını Başlat
            </Button>
          </div>
        )}

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4">
          <Button variant={isMicOn ? "secondary" : "destructive"} size="icon" className="rounded-full w-12 h-12" onClick={() => setIsMicOn(!isMicOn)}>
            {isMicOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
          </Button>
          <Button variant={isCameraOn ? "secondary" : "destructive"} size="icon" className="rounded-full w-12 h-12" onClick={() => setIsCameraOn(!isCameraOn)}>
            {isCameraOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      <Card className="p-6 bg-slate-50 border-slate-200 shadow-lg">
        <div className="flex items-center gap-2 mb-4 text-slate-600 font-semibold">
          <MessageSquare className="w-5 h-5" /> Canlı Konuşma Dökümü
        </div>
        <div className="h-48 overflow-y-auto space-y-2 p-4 bg-white rounded-lg border border-slate-100">
          <AnimatePresence initial={false}>
            {transcript.map((msg, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-slate-700 border-b border-slate-50 pb-1">
                {msg}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </Card>
    </div>
  );
};
