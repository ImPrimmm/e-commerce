import { put, del } from "@vercel/blob";
import { NextResponse } from "next/server";

export const PUT = async (request: Request) => {
    const form = await request.formData();
    const file = form.get("file") as File;

    if(file.size === 0 || file.size === undefined) {
        return NextResponse.json({ error: "File is required" }, { status: 400 });
    }
    if (file.size > 4 * 1024 * 1024) {
        return NextResponse.json({ error: "File size must be less than 4MB" }, { status: 400 });
    }
    if (!file.type.startsWith("image/")) {
        return NextResponse.json({ error: "File must be an image" }, { status: 400 });
    }

    const blob = await put(file.name, file, {
        access:"public",
        multipart: true,
    })
    return NextResponse.json(blob);
}

export const DELETE = async (request: Request) => {
    const {searchParams} = new URL(request.url);
    const imageUrl = searchParams.get("imageUrl") as string;
    console.log(imageUrl);
    await del(imageUrl)
return NextResponse.json({ message: "Image deleted successfully", status: 200 });
}