import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export function PlayfairCipher() {
  const [text, setText] = useState('');
  const [key, setKey] = useState('');
  const [result, setResult] = useState('');
  const [matrix, setMatrix] = useState<string[][]>([]);

  const generateMatrix = (key: string): string[][] => {
    const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '').replace(/J/g, 'I');
    const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ'; // J digabung dengan I
    const used = new Set<string>();
    const chars: string[] = [];

    // Tambahkan karakter dari kunci
    for (const char of cleanKey) {
      if (!used.has(char)) {
        chars.push(char);
        used.add(char);
      }
    }

    // Tambahkan sisa alfabet
    for (const char of alphabet) {
      if (!used.has(char)) {
        chars.push(char);
        used.add(char);
      }
    }

    // Buat matrix 5x5
    const matrix: string[][] = [];
    for (let i = 0; i < 5; i++) {
      matrix.push(chars.slice(i * 5, (i + 1) * 5));
    }

    return matrix;
  };

  const findPosition = (matrix: string[][], char: string): [number, number] => {
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 5; col++) {
        if (matrix[row][col] === char) {
          return [row, col];
        }
      }
    }
    return [0, 0];
  };

  const playfairEncrypt = (text: string, key: string): string => {
    if (!key) return text;
    
    const matrix = generateMatrix(key);
    setMatrix(matrix);
    
    const cleanText = text.toUpperCase().replace(/[^A-Z]/g, '').replace(/J/g, 'I');
    const pairs: string[] = [];

    // Buat pasangan huruf
    let i = 0;
    while (i < cleanText.length) {
      let first = cleanText[i];
      let second = i + 1 < cleanText.length ? cleanText[i + 1] : 'X';

      if (first === second) {
        second = 'X';
        i++;
      } else {
        i += 2;
      }

      pairs.push(first + second);
    }

    // Enkripsi setiap pasangan
    const encrypted = pairs
      .map((pair) => {
        const [row1, col1] = findPosition(matrix, pair[0]);
        const [row2, col2] = findPosition(matrix, pair[1]);

        if (row1 === row2) {
          // Sama baris, geser ke kanan
          return matrix[row1][(col1 + 1) % 5] + matrix[row2][(col2 + 1) % 5];
        } else if (col1 === col2) {
          // Sama kolom, geser ke bawah
          return matrix[(row1 + 1) % 5][col1] + matrix[(row2 + 1) % 5][col2];
        } else {
          // Bentuk persegi panjang
          return matrix[row1][col2] + matrix[row2][col1];
        }
      })
      .join('');

    return encrypted;
  };

  const playfairDecrypt = (text: string, key: string): string => {
    if (!key) return text;
    
    const matrix = generateMatrix(key);
    setMatrix(matrix);
    
    const cleanText = text.toUpperCase().replace(/[^A-Z]/g, '');
    const pairs: string[] = [];

    // Buat pasangan huruf
    for (let i = 0; i < cleanText.length; i += 2) {
      if (i + 1 < cleanText.length) {
        pairs.push(cleanText[i] + cleanText[i + 1]);
      }
    }

    // Dekripsi setiap pasangan
    const decrypted = pairs
      .map((pair) => {
        const [row1, col1] = findPosition(matrix, pair[0]);
        const [row2, col2] = findPosition(matrix, pair[1]);

        if (row1 === row2) {
          // Sama baris, geser ke kiri
          return matrix[row1][(col1 + 4) % 5] + matrix[row2][(col2 + 4) % 5];
        } else if (col1 === col2) {
          // Sama kolom, geser ke atas
          return matrix[(row1 + 4) % 5][col1] + matrix[(row2 + 4) % 5][col2];
        } else {
          // Bentuk persegi panjang
          return matrix[row1][col2] + matrix[row2][col1];
        }
      })
      .join('');

    return decrypted;
  };

  const handleEncrypt = () => {
    if (!key) {
      alert('Silakan masukkan kunci!');
      return;
    }
    setResult(playfairEncrypt(text, key));
  };

  const handleDecrypt = () => {
    if (!key) {
      alert('Silakan masukkan kunci!');
      return;
    }
    setResult(playfairDecrypt(text, key));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Playfair Cipher</CardTitle>
          <CardDescription>
            Playfair cipher adalah cipher substitusi digraf yang menggunakan matriks 5x5 huruf.
            Huruf J digabungkan dengan I. Enkripsi dilakukan pada pasangan huruf.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="playfair-text">Teks Input</Label>
            <Textarea
              id="playfair-text"
              placeholder="Masukkan teks di sini..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="playfair-key">Kunci (hanya huruf)</Label>
            <Input
              id="playfair-key"
              type="text"
              placeholder="Contoh: PLAYFAIR"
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

          {matrix.length > 0 && (
            <div className="space-y-2">
              <Label>Matriks Playfair</Label>
              <div className="grid grid-cols-5 gap-1 max-w-[200px]">
                {matrix.flat().map((char, idx) => (
                  <div
                    key={idx}
                    className="aspect-square flex items-center justify-center border border-border rounded bg-muted font-mono"
                  >
                    {char}
                  </div>
                ))}
              </div>
            </div>
          )}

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
