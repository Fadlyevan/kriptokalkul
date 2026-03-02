import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { CaesarCipher } from './components/CaesarCipher';
import { VigenereCipher } from './components/VigenereCipher';
import { PlayfairCipher } from './components/PlayfairCipher';
import { RailFenceCipher } from './components/RailFenceCipher';
import { Shield } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8 text-center space-y-2">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="size-10 text-primary" />
            <h1 className="scroll-m-20 text-4xl tracking-tight">
              Kalkulator Kriptografi Klasik
            </h1>
          </div>
          <p className="text-muted-foreground">
            Alat enkripsi dan dekripsi menggunakan algoritma kriptografi klasik
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="caesar" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="caesar">Caesar</TabsTrigger>
            <TabsTrigger value="vigenere">Vigenere</TabsTrigger>
            <TabsTrigger value="playfair">Playfair</TabsTrigger>
            <TabsTrigger value="railfence">Rail Fence</TabsTrigger>
          </TabsList>

          <TabsContent value="caesar" className="mt-6">
            <CaesarCipher />
          </TabsContent>

          <TabsContent value="vigenere" className="mt-6">
            <VigenereCipher />
          </TabsContent>

          <TabsContent value="playfair" className="mt-6">
            <PlayfairCipher />
          </TabsContent>

          <TabsContent value="railfence" className="mt-6">
            <RailFenceCipher />
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>
            Aplikasi ini mengimplementasikan algoritma kriptografi klasik untuk tujuan
            pembelajaran dan demonstrasi.
          </p>
        </div>
      </div>
    </div>
  );
}
