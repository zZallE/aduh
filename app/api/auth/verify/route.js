export async function POST() {
  return Response.json(
    { error: "Verifikasi OTP dan penyimpanan database belum dikonfigurasi. Akun belum dibuat." },
    { status: 503 }
  );
}