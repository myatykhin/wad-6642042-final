import Customer from "@/models/Customer";
import dbConnect from "@/lib/db";

export async function GET() {
  await dbConnect();
  const customers = await Customer.find();
  return Response.json(customers);
}

export async function POST(req) {
  await dbConnect();
  const data = await req.json();
  const customer = await Customer.create(data);
  return Response.json(customer);
}