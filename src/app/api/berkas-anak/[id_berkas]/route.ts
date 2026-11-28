import { lstat, readFile } from "node:fs/promises";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import type { RoleName } from "@/features/auth/types/auth.types";
import {
  resolveBerkasAnakStorageFile,
} from "@/features/berkas-anak/utils/berkas-storage.utils";
import { can } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

interface RouteContext {
  params: Promise<{ id_berkas: string }>;
}

function isMissingFile(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "ENOENT"
  );
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  const session = await auth();
  const user = session?.user as
    | { id_user?: unknown; role?: RoleName }
    | undefined;
  const role = user?.role;

  if (!role) {
    return NextResponse.json({ message: "Autentikasi diperlukan." }, { status: 401 });
  }

  const rawUserId = user?.id_user;
  const userId =
    typeof rawUserId === "number" &&
    Number.isSafeInteger(rawUserId) &&
    rawUserId > 0
      ? rawUserId
      : null;
  const isChild = role === "Anak Panti" && can(role, "berkas:view_own");
  const isStaff = can(role, "anak_panti:view");

  if ((!isChild || userId === null) && !isStaff) {
    return new NextResponse(null, { status: 404 });
  }

  const { id_berkas: rawDocumentId } = await params;
  if (!/^[1-9]\d*$/.test(rawDocumentId)) {
    return new NextResponse(null, { status: 404 });
  }

  const idBerkas = Number(rawDocumentId);
  if (!Number.isSafeInteger(idBerkas)) {
    return new NextResponse(null, { status: 404 });
  }

  const berkas = await prisma.berkas_anak.findUnique({
    where: { id_berkas: idBerkas },
    include: {
      anak_panti: {
        select: { id_user: true },
      },
    },
  });

  if (
    !berkas ||
    (isChild && berkas.anak_panti.id_user !== userId)
  ) {
    return new NextResponse(null, { status: 404 });
  }

  let storageFile: ReturnType<typeof resolveBerkasAnakStorageFile>;
  try {
    storageFile = resolveBerkasAnakStorageFile(berkas.file_path);
  } catch (error) {
    console.error("Kunci penyimpanan berkas anak tidak valid.", error);
    return new NextResponse(null, { status: 404 });
  }

  let fileContents: Buffer;
  try {
    const fileStat = await lstat(storageFile.absolutePath);
    if (!fileStat.isFile() || fileStat.isSymbolicLink()) {
      return new NextResponse(null, { status: 404 });
    }
    fileContents = await readFile(storageFile.absolutePath);
  } catch (error) {
    if (isMissingFile(error)) {
      return new NextResponse(null, { status: 404 });
    }
    console.error("Gagal membaca berkas anak.", error);
    return NextResponse.json(
      { message: "Berkas tidak dapat dibaca." },
      { status: 500 },
    );
  }

  const disposition =
    request.nextUrl.searchParams.get("download") === "1"
      ? "attachment"
      : "inline";
  const safeFileName = encodeURIComponent(berkas.nama_berkas);

  return new NextResponse(new Uint8Array(fileContents), {
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      "Content-Disposition": `${disposition}; filename*=UTF-8''${safeFileName}`,
      "Content-Length": String(fileContents.byteLength),
      "Content-Type": storageFile.contentType,
      "X-Content-Type-Options": "nosniff",
    },
  });
}
