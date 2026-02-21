import { NextRequest, NextResponse } from 'next/server';
import type { CharacterItem } from '../../../types/types';

export async function POST(req: NextRequest) {
  try {
    const selectedItems: CharacterItem[] = await req.json();

    if (!selectedItems || selectedItems.length === 0) {
      return NextResponse.json({ error: 'No items selected' }, { status: 400 });
    }

    const headers = ['Name', 'Gender', 'Species', 'Details URL'];
    const rows = selectedItems.map((i) => [
      i.name,
      i.gender,
      i.species,
      `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/?details=${i.id}`,
    ]);

    const csvContent = [headers, ...rows].map((r) => r.join(',')).join('\n');

    return new Response(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="selected_items.csv"`,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate CSV' }, { status: 500 });
  }
}
