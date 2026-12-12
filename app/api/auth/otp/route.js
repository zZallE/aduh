export async function POST() {
  return Response.json(
    { error: "Pengiriman OTP belum dikonfigurasi. Akun belum dibuat dan data pendaftaran tidak disimpan." },
    { status: 503 }
  );
}