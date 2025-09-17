import Layout from "../components/Layout";

export default function Contact() {
  return (
    <Layout>
      <h2 className="text-2xl font-bold">Contact Us</h2>
      <form className="mt-4 space-y-4">
        <input type="text" placeholder="Name" className="w-full border p-2 rounded" />
        <input type="email" placeholder="Email" className="w-full border p-2 rounded" />
        <textarea placeholder="Message" className="w-full border p-2 rounded"></textarea>
        <button className="bg-blue-600 text-white px-6 py-2 rounded">Send</button>
      </form>
    </Layout>
  );
}
