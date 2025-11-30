'use client';

import Image from 'next/image';
import { Facebook, Twitter, Instagram } from 'lucide-react';

interface Director {
  id: number;
  name: string;
  title: string;
  country: string;
  photo: string;
  facebook?: string;
  twitter?: string;
  instagram?: string;
}

const directors: Director[] = [
  { id: 1, name: 'Soban Paul Ayah', title: 'Chair, Sasse Alumni Association – Canada', country: 'Canada', photo: 'https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/08/Paul-Ayah-683x1024-1.jpg' },
  { id: 2, name: 'Soban Bertrand Fote', title: 'Chair, Sasse Alumni Association – USA', country: 'USA', photo: 'https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/08/Paul-Ayah-683x1024-1.png' },
  { id: 3, name: 'Soban Aloys Iboegha', title: 'Cameroon Representative', country: 'Cameroon', photo: 'https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/08/Paul-Ayah-683x1024-1-1.png' },
  { id: 4, name: 'Soban Larry Ekanev', title: 'Director – USA', country: 'USA', photo: 'https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/08/Aloys-Ibeagha-683x1024-1.png' },
  { id: 5, name: 'Soban Augustine Agbor', title: 'Director – USA', country: 'USA', photo: 'https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/08/Paul-Ayah-683x1024-2.png' },
  { id: 6, name: 'Soban Quintus Enow', title: 'Director – USA', country: 'USA', photo: 'https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/08/Paul-Ayah-683x1024-3.png' },
  { id: 7, name: 'Soban Emmanuel Asanji', title: 'Director – Canada', country: 'Canada', photo: 'https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/08/Paul-Ayah-683x1024-4.png' },
  { id: 8, name: 'Soban Nick Enow', title: 'Director – USA', country: 'USA', photo: 'https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/08/Paul-Ayah-683x1024-5.png' },
];

export default function BoardOfDirectors() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <div className="text-center mb-12">
        <p className="uppercase tracking-[0.25em] text-xs text-[#3B2AA3]/80 mb-2">
          Leadership
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#24175A]">
          Board of Directors
        </h2>
        <p className="text-neutral-600 mt-2 max-w-xl mx-auto">
          Meet the dedicated SOBANS who guide and shape the vision of SOBA America across the globe.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {directors.map((dir) => (
          <div
            key={dir.id}
            className="group bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all"
          >
            <div className="relative w-full aspect-[3/4] overflow-hidden">
              <Image
                src={dir.photo}
                alt={dir.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-70 group-hover:opacity-80 transition" />
            </div>

            <div className="p-5 text-center">
              <h3 className="font-serif text-lg font-semibold text-[#24175A]">
                {dir.name}
              </h3>
              <p className="text-sm text-neutral-600 mt-1">{dir.title}</p>
              <p className="text-xs text-neutral-500 uppercase tracking-wide mt-1">
                {dir.country}
              </p>

              {/* Socials */}
              <div className="flex justify-center gap-4 mt-4">
                {dir.facebook && (
                  <a href={dir.facebook} target="_blank" className="text-[#3B2AA3] hover:text-[#C42D2D] transition">
                    <Facebook size={16} />
                  </a>
                )}
                {dir.twitter && (
                  <a href={dir.twitter} target="_blank" className="text-[#3B2AA3] hover:text-[#C42D2D] transition">
                    <Twitter size={16} />
                  </a>
                )}
                {dir.instagram && (
                  <a href={dir.instagram} target="_blank" className="text-[#3B2AA3] hover:text-[#C42D2D] transition">
                    <Instagram size={16} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
