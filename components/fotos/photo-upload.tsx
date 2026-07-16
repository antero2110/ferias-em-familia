"use client";

import { useEffect, useState } from "react";

export default function PhotoUpload() {
  const [photos, setPhotos] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("photos");
    if (saved) setPhotos(JSON.parse(saved));
  }, []);

  function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();

      reader.onload = () => {
        const image = reader.result as string;

        setPhotos((prev) => {
          const list = [...prev, image];
          localStorage.setItem("photos", JSON.stringify(list));
          return list;
        });
      };

      reader.readAsDataURL(file);
    });
  }

  return (
    <>
      <input
        type="file"
        multiple
        accept="image/*"
        onChange={upload}
      />

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
{photos.map((photo, index) => (

  <div
    key={index}
    className="group relative"
  >

    <img
      src={photo}
      className="aspect-square w-full rounded-2xl object-cover shadow-lg"
    />

    <div className="absolute inset-0 flex items-center justify-center gap-3 rounded-2xl bg-black/50 opacity-0 transition group-hover:opacity-100">

      <button
        onClick={() => window.open(photo)}
        className="rounded-lg bg-white px-3 py-2"
      >
        🔍
      </button>

      <button
        onClick={() => {
          const a = document.createElement("a");
          a.href = photo;
          a.download = `foto-${index + 1}.jpg`;
          a.click();
        }}
        className="rounded-lg bg-white px-3 py-2"
      >
        ⬇️
      </button>

      <button
        onClick={() => {
          const novaLista = photos.filter((_, i) => i !== index);
          setPhotos(novaLista);
          localStorage.setItem("photos", JSON.stringify(novaLista));
        }}
        className="rounded-lg bg-red-600 px-3 py-2 text-white"
      >
        🗑
      </button>

    </div>

  </div>

))}
      </div>
    </>
  );
}