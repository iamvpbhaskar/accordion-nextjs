"use client"; 
import { useState } from "react";

export default function Home() {
  const accordionItems = [
    {
      id: 1,
      title: "How were the Himalayas formed?",
      description:
        "Millions of years ago, the Indian tectonic plate collided with the Eurasian plate. This dramatic impact didn't just shake the Earth—it gave birth to the mighty Himalayas. The land buckled and rose, creating the youngest and tallest mountain range on our planet. And they're still growing! Every year, the Himalayas rise a few millimeters, slowly reaching for the sky.",
    },
    {
      id: 2,
      title: "Why are the Himalayas called the 'Third Pole'?",
      description:
        "The Himalayas are often referred to as the 'Third Pole' because they hold the largest reserve of ice and snow outside of the Arctic and Antarctic. The glaciers and snowfields here feed major rivers like the Ganges, Indus, and Brahmaputra. For over a billion people living downstream, the Himalayas are not just mountains—they're lifelines.",
    },
    {
      id: 3,
      title: "Are there any hidden or mythical places in the Himalayas?",
      description:
        "Yes, legends speak of 'Shambhala'—a mystical kingdom said to be hidden somewhere in the Himalayas. Tibetan lore describes it as a place of peace and enlightenment, inaccessible to all but the pure of heart. Explorers and monks have searched for it, but its location remains a mystery, fueling countless stories and dreams of secret realms high above the clouds.",
    },
    {
      id: 4,
      title: "Why is Mount Everest so dangerous to climb?",
      description:
        "Mount Everest, the highest point on Earth, is not just tall—it's treacherous. Climbers face brutal winds, freezing temperatures, and thin oxygen levels in what's known as the 'death zone'. One misstep or sudden storm can be fatal. Yet, each year, many adventurers risk everything for a chance to stand on its summit, making Everest a symbol of both ambition and awe.",
    },
  ];

  const [activeItem, setActiveItem] = useState(null);

  const toggleAccordion = (id) => {
    setActiveItem(activeItem === id ? null : id); 
  };

  return (
    <main
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat p-6"
      style={{ backgroundImage: "url('/wallpaper.jpg')" }}
    >
      <div className="max-w-2xl w-full bg-white/30 rounded-2xl shadow-2xl backdrop-blur-lg border border-white/20 p-6">
        <h1 className="text-center text-3xl font-bold text-gray-900 mb-6">
          Mysteries of the Himalayas
        </h1>

        <div className="space-y-4">
          {accordionItems.map((item) => (
            <div
              key={item.id}
              className={`rounded-xl shadow-xl overflow-hidden transition-all duration-300 ${
                activeItem === item.id ? "bg-gray-900 text-white" : "bg-blue-900 text-white"
              }`}
            >
              {/* Title row */}
              <div
                className="flex justify-between items-center px-4 py-3 cursor-pointer"
                onClick={() => toggleAccordion(item.id)}
              >
                <h2
                  className={`text-lg font-semibold ${
                    activeItem === item.id ? "text-white-400" : ""
                  }`}
                >
                  {item.title}
                </h2>
                <span className="text-lg">
                  {activeItem === item.id ? "✕" : "+"}
                </span>
              </div>
              {/* Description */}
              <div
                className={`px-4 py-4 leading-relaxed transition-all duration-800 ${
                  activeItem === item.id ? "max-h-screen opacity-900" : "max-h-0 opacity-0 overflow-hidden"
                }`}
              >
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
