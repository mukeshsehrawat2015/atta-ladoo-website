import React, { useState } from "react";

const pricingOptions = [
  { weight: "200 gm", price: 150 },
  { weight: "500 gm", price: 300 },
  { weight: "1 kg", price: 575 },
];

export default function App() {
  const [selectedOption, setSelectedOption] = useState(pricingOptions[0]);

  const whatsappLink = `https://wa.me/918527890797?text=${encodeURIComponent(
    `Hello, I would like to order Homemade Atta Ladoo (${selectedOption.weight}) Price ₹${selectedOption.price}`
  )}`;

  return (
    <main>
      <section>
        <h1>Homemade Atta Ladoo</h1>
        <p><strong>Healthy Homemade Atta Ladoo – No White Sugar, Only Love ❤️</strong></p>
        <img src="https://via.placeholder.com/800x400?text=Homemade+Atta+Ladoo" alt="Homemade Atta Ladoo" />
      </section>

      <section>
        <h2>Pure & Traditional Taste</h2>
        <p>Made from whole wheat flour, naturally sweetened and rich in dry fruits.</p>
      </section>

      <section>
        <h2>Pricing & Order</h2>
        {pricingOptions.map(option => (
          <label key={option.weight}>
            <input type="radio" name="price" checked={selectedOption.weight === option.weight}
              onChange={() => setSelectedOption(option)} />
            {option.weight} – ₹{option.price}
          </label>
        ))}
        <a href={whatsappLink} target="_blank" rel="noreferrer">
          <button>Order on WhatsApp</button>
        </a>
      </section>

      <footer>
        <p>WhatsApp: 8527890797</p>
        <p>Made with love in our home kitchen ❤️</p>
      </footer>
    </main>
  );
}
