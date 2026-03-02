import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export function CaesarCipher() {
  const [text, setText] = useState('');
  const [shift, setShift] = useState(3);
  const [result, setResult] = useState('');

  const caesarEncrypt = (text: string, shift: number): string => {
    return text
      .split('')
      .map((char) => {
        if (char.match(/[a-z]/i)) {
          const code = char.charCodeAt(0);
          const isUpperCase = char === char.toUpperCase();
          const base = isUpperCase ? 65 : 97;
          return String.fromCharCode(((code - base + shift) % 26) + base);
        }
        return char;
      })
      .join('');
  };

  const caesarDecrypt = (text: string, shift: number): string => {
    return caesarEncrypt(text, 26 - (shift % 26));
  };

  const handleEncrypt = () => {
    setResult(caesarEncrypt(text, shift % 26));
  };

  const handleDecrypt = () => {
    setResult(caesarDecrypt(text, shift % 26));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Caesar Cipher</CardTitle>
          <CardDescription>
            Caesar cipher adalah cipher substitusi sederhana yang menggeser setiap huruf dalam plaintext
            sejumlah posisi tertentu dalam alfabet.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="caesar-text">Teks Input</Label>
            <Textarea
              id="caesar-text"
              placeholder="Masukkan teks di sini..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="caesar-shift">Shift (Pergeseran): {shift}</Label>
            <Input
              id="caesar-shift"
              type="number"
              min="0"
              max="25"
              value={shift}
              onChange={(e) => setShift(parseInt(e.target.value) || 0)}
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={handleEncrypt}>Enkripsi</Button>
            <Button onClick={handleDecrypt} variant="outline">
              Dekripsi
            </Button>
          </div>

          {result && (
            <div className="space-y-2">
              <Label>Hasil</Label>
              <Textarea value={result} readOnly rows={4} className="font-mono" />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
