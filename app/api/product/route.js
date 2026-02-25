import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import cloudinary from "@/lib/cloudinary";

export async function POST(req) {
  try {
    await connectDB();
    const formData = await req.formData();

    const name = formData.get("name");
    const description = formData.get("description");
    const price = formData.get("price");

    const imageUrls = [];

    for (let i = 1; i <= 4; i++) {
      const file = formData.get(`image${i}`);
      if (file && typeof file === "object") {
        const buffer = Buffer.from(await file.arrayBuffer());
        const uploadRes = await new Promise((resolve, reject) => {
          cloudinary.uploader
            .upload_stream({ folder: "products" }, (error, result) => {
              if (error) reject(error);
              else resolve(result);
            })
            .end(buffer);
        });

        imageUrls.push(uploadRes.secure_url);
      }
    }

    const newProduct = new Product({
      name,
      description,
      price,
      images: imageUrls,
    });

    await newProduct.save();
    return NextResponse.json({ success: true, product: newProduct });
  } catch (err) {
    console.error("Product upload error:", err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page")) || 1;
    const limit = parseInt(searchParams.get("limit")) || 9;
    const sort = searchParams.get("sort") || "newest";
    const category = searchParams.get("category");

    const query = {};
    if (category) query.category = category;

    // Sorting
    let sortQuery = {};
    switch (sort) {
      case "priceLow":
        sortQuery = { price: 1 };
        break;
      case "priceHigh":
        sortQuery = { price: -1 };
        break;
      case "newest":
        sortQuery = { createdAt: -1 };
        break;
      case "popular":
        sortQuery = { popularity: -1 }; // assume you store popularity metric
        break;
      default:
        sortQuery = { createdAt: -1 };
    }

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort(sortQuery)
      .skip((page - 1) * limit)
      .limit(limit);

    return NextResponse.json({
      products,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    console.error("Product fetch error:", err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}