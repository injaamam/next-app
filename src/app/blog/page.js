"use client";

import { useEffect, useState } from "react";
import Message from "../../components/Message";

export default function BlogPage() {
  const [text, setText] = useState("Loading...");

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/hello");
      const data = await res.json();

      if (!res.ok) {
        setText(data.error || "Request failed");
        return;
      }

      setText(`${data.message} | DB Time: ${data.dbTime}`);
    }

    load();
  }, []);

  return (
    <main>
      <Message text="Blog Page" />
      <Message text={text} />
    </main>
  );
}
