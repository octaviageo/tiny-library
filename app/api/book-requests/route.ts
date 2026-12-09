import { z } from "zod";
import { supabaseAdmin } from "../../lib/supabase-admin";

const BookRequestSchema = z.object({
  bookId: z.string().min(1),
  bookName: z.string().min(1).max(200),
  author: z.string().min(1).max(200),
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  message: z.string().trim().max(500).optional().default(""),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = BookRequestSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Please check your details and try again." },
      { status: 400 }
    );
  }

  const { bookId, bookName, author, name, email, message } = parsed.data;

  const { error } = await supabaseAdmin.from("book_requests").insert({
    book_id: bookId,
    book_name: bookName,
    author,
    name,
    email,
    message,
  });

  if (error) {
    console.error("Supabase insert failed:", error);
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }

  return Response.json({ ok: true }, { status: 201 });
}