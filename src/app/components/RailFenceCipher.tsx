import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export function RailFenceCipher() {
  const [text, setText] = useState('');
  const [rails, setRails] = useState(3);
  const [result, setResult] = useState('');

  const railFenceEncrypt = (text: string, numRails: number): string => {
    if (numRails <= 1) return text;

    const fence: string[][] = Array(numRails)
      .fill(null)
      .map(() => []);
    let rail = 0;
    let direction = 1;

    for (const char of text) {
      fence[rail].push(char);
      rail += direction;

      if (rail === 0 || rail === numRails - 1) {
        direction = -direction;
      }
    }

    return fence.flat().join('');
  };

  const railFenceDecrypt = (text: string, numRails: number): string => {
    if (numRails <= 1) return text;

    const fence: (string | null)[][] = Array(numRails)
      .fill(null)
      .map(() => Array(text.length).fill(null));

    // Tandai posisi zigzag
    let rail = 0;
    let direction = 1;
    for (let i = 0; i < text.length; i++) {
      fence[rail][i] = '*';
      rail += direction;

      if (rail === 0 || rail === numRails - 1) {
        direction = -direction;
      }
    }

    // Isi karakter
    let index = 0;
    for (let r = 0; r < numRails; r++) {
      for (let c = 0; c < text.length; c++) {
        if (fence[r][c] === '*' && index < text.length) {
          fence[r][c] = text[index++];
        }
      }
    }

    // Baca zigzag
    rail = 0;
    direction = 1;
    const result: string[] = [];
    for (let i = 0; i < text.length; i++) {
      if (fence[rail][i] !== null) {
        result.push(fence[rail][i] as string);
      }
      rail += direction;

      if (rail === 0 || rail === numRails - 1) {
        direction = -direction;
      }
    }

    return result.join('');
  };

  const handleEncrypt = () => {
    if (rails < 2) {
      alert('Jumlah rails harus minimal 2!');
      return;
    }
    setResult(railFenceEncrypt(text, rails));
  };

  const handleDecrypt = () => {
    if (rails < 2) {
      alert('Jumlah rails harus minimal 2!');
      return;
    }
    setResult(railFenceDecrypt(text, rails));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Rail Fence Cipher</CardTitle>
          <CardDescription>
            Rail Fence cipher adalah cipher transposisi yang menulis pesan dalam pola zigzag
            pada sejumlah "rel" dan kemudian membacanya baris demi baris.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="railfence-text">Teks Input</Label>
            <Textarea
              id="railfence-text"
              placeholder="Masukkan teks di sini..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="railfence-rails">Jumlah Rails: {rails}</Label>
            <Input
              id="railfence-rails"
              type="number"
              min="2"
              max="10"
              value={rails}
              onChange={(e) => setRails(parseInt(e.target.value) || 2)}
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
