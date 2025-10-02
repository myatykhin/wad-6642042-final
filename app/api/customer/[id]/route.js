import Customer from "@/models/Customer";
import dbConnect from "@/lib/db";

export async function GET(req, { params }) {
  await dbConnect();
  const customer = await Customer.findById(params.id);
  return Response.json(customer);
}

export async function PUT(req, { params }) {
  await dbConnect();
  const data = await req.json();
  const customer = await Customer.findByIdAndUpdate(params.id, data, { new: true });
  return Response.json(customer);
}

export async function DELETE(req, { params }) {
  await dbConnect();
  await Customer.findByIdAndDelete(params.id);
  return Response.json({ success: true });
}