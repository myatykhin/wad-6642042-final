import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: String,
  address: String,
});

const Customer = mongoose.models.customer || mongoose.model("customer", customerSchema);

export default Customer;