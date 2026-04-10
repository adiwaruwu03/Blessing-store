import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

type CreateOrderRequestPayload = {
  productId: string;
  productName: string;
  productCategory: string;
  productGender: 'pria' | 'wanita';
  productPrice: number;
  selectedColor?: string;
  selectedSize?: string;
  whatsappMessage: string;
};

function getSupabaseServerClient() {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      'Missing Supabase credentials for order request API. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY for server-side access.'
    );
  }

  return createClient(supabaseUrl, supabaseKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreateOrderRequestPayload;

    if (!body.productId || !body.productName || !body.productCategory || !body.productGender) {
      return NextResponse.json({ message: 'Data produk belum lengkap.' }, { status: 400 });
    }

    const supabase = getSupabaseServerClient();
    const { error } = await supabase.from('order_requests').insert({
      product_id: body.productId,
      product_name: body.productName,
      product_category: body.productCategory,
      product_gender: body.productGender,
      product_price: body.productPrice,
      selected_color: body.selectedColor || null,
      selected_size: body.selectedSize || null,
      whatsapp_message: body.whatsappMessage || null,
      source: 'whatsapp',
      status: 'pending',
    });

    if (error) {
      return NextResponse.json({ message: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      {
        message: error instanceof Error ? error.message : 'Unexpected error.',
      },
      { status: 500 }
    );
  }
}
