export type Accommodation = {
  id: "suites" | "chale";
  name: string;
  shortDescription: string;
  description: string;
  capacity: string;
  beds: string;
  size?: string;
  amenities: string[];
  note?: string;
  ctaContext: "suites" | "chale";
  images: { src: string; alt: string }[];
};

export const accommodations: Accommodation[] = [
  {
    id: "suites",
    name: "Suítes",
    shortDescription:
      "4 suítes confortáveis para até 3 pessoas, com café da manhã incluso.",
    description:
      "A pousada conta com quatro suítes pensadas para quem busca conforto e tranquilidade em Costa Dourada. Cada suíte oferece ar-condicionado, frigobar, TV e Wi-Fi. O café da manhã é exclusivo para hóspedes das suítes.",
    capacity: "Até 3 pessoas por suíte",
    beds: "1 cama de casal queen size + 1 cama de solteiro",
    size: "Quarto: 4,40 m x 3,50 m | Banheiro: 1,20 m x 3,50 m",
    amenities: [
      "Ar-condicionado",
      "Frigobar",
      "TV",
      "Wi-Fi",
      "Banheiro privativo",
      "Café da manhã (exclusivo das suítes)",
    ],
    note: "Café da manhã exclusivo para hóspedes das suítes.",
    ctaContext: "suites",
    images: [
      {
        src: "/images/suite-recanto-na-mata-quarto.jpg",
        alt: "Quarto de suíte na Pousada Recanto na Mata, com cama arrumada e iluminação aconchegante",
      },
      {
        src: "/images/suite-recanto-na-mata-cama.jpg",
        alt: "Cama de suíte na Pousada Recanto na Mata",
      },
      {
        src: "/images/suite-recanto-na-mata-entrada.jpg",
        alt: "Entrada das suítes da Pousada Recanto na Mata, com varanda e rede",
      },
      {
        src: "/images/suite-recanto-na-mata-quarto-2.jpg",
        alt: "Suíte da Pousada Recanto na Mata, com cama de casal e cama de solteiro",
      },
    ],
  },
  {
    id: "chale",
    name: "Chalé",
    shortDescription:
      "Chalé completo para até 8 pessoas, com cozinha e área de churrasco.",
    description:
      "O chalé é ideal para famílias ou grupos que desejam mais independência durante a estadia. Possui dois quartos, dois banheiros, cozinha equipada e área de churrasco, além de ar-condicionado, frigobar, TV e Wi-Fi.",
    capacity: "Até 8 pessoas",
    beds: "3 camas de casal + 1 beliche + 1 cama de solteiro",
    amenities: [
      "2 quartos",
      "2 banheiros",
      "Cozinha equipada (geladeira, fogão, pia, utensílios, misteira e liquidificador)",
      "Área de churrasco",
      "Ar-condicionado",
      "Frigobar",
      "TV",
      "Wi-Fi",
    ],
    note: "O café da manhã não está incluso na hospedagem do chalé.",
    ctaContext: "chale",
    images: [
      {
        src: "/images/chale-recanto-na-mata-entrada.jpg",
        alt: "Entrada do chalé da Pousada Recanto na Mata",
      },
      {
        src: "/images/chale-recanto-na-mata-quarto.jpg",
        alt: "Quarto do chalé da Pousada Recanto na Mata, com cama de casal e beliche",
      },
      {
        src: "/images/chale-recanto-na-mata-cozinha.jpg",
        alt: "Cozinha equipada do chalé da Pousada Recanto na Mata, com geladeira, pia e utensílios",
      },
      {
        src: "/images/chale-recanto-na-mata-area-churrasco.jpg",
        alt: "Área de churrasco do chalé da Pousada Recanto na Mata",
      },
      {
        src: "/images/chale-recanto-na-mata-banheiro.jpg",
        alt: "Banheiro do chalé da Pousada Recanto na Mata",
      },
      {
        src: "/images/chale-recanto-na-mata-quarto-2.jpg",
        alt: "Segundo quarto do chalé da Pousada Recanto na Mata",
      },
      {
        src: "/images/chale-recanto-na-mata-quarto-beliche.jpg",
        alt: "Beliche em quarto do chalé da Pousada Recanto na Mata",
      },
    ],
  },
];
