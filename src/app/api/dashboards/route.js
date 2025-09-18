import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb"; // seu arquivo de conexão

export async function GET() {
  try {
    const client = await clientPromise;
    
    const db = client.db(process.env.MONGODB_DB);
    if (!process.env.MONGODB_DB) {
      return NextResponse.json({ success: false, error: 'MONGODB_DB não está definido' }, { status: 500 });
    }

    const collectionName = process.env.MONGODB_COLLECTION || "dashboards";
    
    const collection = db.collection(collectionName);

    const dashboards = await collection.find({}).toArray();
    return NextResponse.json({ success: true, dashboards });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);
    const collectionName = process.env.MONGODB_COLLECTION || "dashboards";
    const collection = db.collection(collectionName);

    const result = await collection.insertOne(body);

    return NextResponse.json({ success: true, insertedId: result.insertedId });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
