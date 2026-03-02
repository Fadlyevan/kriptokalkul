import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export function VigenereCipher() {
  const [text, setText] = useState('');
  const [key, setKey] = useState('');
  const [result, setResult] = useState('');

  const vigenereEncrypt = (text: string, key: string): string => {
    if (!key) return text;
    const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '');
    if (!cleanKey) return text;

    let keyIndex = 0;
    return text
      .split('')
      .map((char) => {
        if (char.match(/[a-z]/i)) {
          const isUpperCase = char === char.toUpperCase();
          const base = isUpperCase ? 65 : 97;
          const charCode = char.toUpperCase().charCodeAt(0) - 65;
          const keyChar = cleanKey[keyIndex % cleanKey.length].charCodeAt(0) - 65;
          keyIndex++;
          const encryptedChar = String.fromCharCode(((charCode + keyChar) % 26) + base);
          return isUpperCase ? encryptedChar : encryptedChar.toLowerCase();
        }
        return char;
      })
      .join('');
  };

  const vigenereDecrypt = (text: string, key: string): string => {
    if (!key) return text;
    const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '');
    if (!cleanKey) return text;

    let keyIndex = 0;
    return text
      .split('')
      .map((char) => {
        if (char.match(/[a-z]/i)) {
          const isUpperCase = char === char.toUpperCase();
          const base = isUpperCase ? 65 : 97;
          const charCode = char.toUpperCase().charCodeAt(0) - 65;
          const keyChar = cleanKey[keyIndex % cleanKey.length].charCodeAt(0) - 65;
          keyIndex++;
          const decryptedChar = String.fromCharCode(((charCode - keyChar + 26) % 26) + base);
          return isUpperCase ? decryptedChar : decryptedChar.toLowerCase();
        }
        return char;
      })
      .join('');
  };

  const handleEncrypt = () => {
    if (!key) {
      alert('Silakan masukkan kunci!');
      return;
    }
    setResult(vigenereEncrypt(text, key));
  };

  const handleDecrypt = () => {
    if (!key) {
      alert('Silakan masukkan kunci!');
      return;
    }
    setResult(vigenereDecrypt(text, key));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Vigenere Cipher</CardTitle>
          <CardDescription>
            Vigenere cipher adalah metode enkripsi polialfabetik yang menggunakan kata kunci untuk
            menggeser huruf-huruf dalam plaintext dengan jumlah pergeseran yang berbeda-beda.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="vigenere-text">Teks Input</Label>
            <Textarea
              id="vigenere-text"
              placeholder="Masukkan teks di sini..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="vigenere-key">Kunci (hanya huruf)</Label>
            <Input
              id="vigenere-key"
              type="text"
              placeholder="Contoh: KUNCI"
              value={key}
              onChange={(e) => setKey(e.target.value)}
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
