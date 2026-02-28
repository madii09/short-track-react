import { NextResponse } from 'next/server';

interface CharacterItem {
  id: number;
  name: string;
  gender: string;
  species: string;
}

export async function POST(req: Request) {
  const body = await req.json();
  const items: CharacterItem[] = body.items;

  if (!items || items.length === 0) {
    return NextResponse.json({ error: 'No items selected' }, { status: 400 });
  }

  const headers = ['Name', 'Gender', 'Species', 'Details URL'];

  const rows = items.map((i) => [
    i.name,
    i.gender,
    i.species,
    `https://rickandmortyapi.com/api/character/${i.id}`,
  ]);

  const csvContent = [headers, ...rows]
    .map((r) => r.join(','))
    .join('\n');

  return new NextResponse(csvContent, {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': `attachment; filename="${items.length}_items.csv"`,
    },
  });
}