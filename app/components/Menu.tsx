import React from "react";

const menuItems = [
  { name: "drip", price_s: "3.00", price_l: "3.75" },
  { name: "latte / cappuccino", price_s: "", price_l: "5.00" },
  { name: "cold brew / flat white", price_s: "", price_l: "5.00" },
  { name: "americano", price_s: "3.50", price_l: "4.25" },
  { name: "cortado", price_s: "3.75", price_l: "" },
  { name: "matcha / chai / mocha", price_s: "", price_l: "5.75" },
  { name: "espresso", price_s: "3.50", price_l: "" },
  { name: "hot chocolate", price_s: "3.50", price_l: "4.00" },
  { name: "water", price_s: "3.00", price_l: "4.00" },
  { name: "milk alt. 1.00", price_s: "", price_l: "flavor .75" },
];

const Menu = () => {
  return (
    <section id="menu" className="min-h-screen flex flex-col items-center justify-center gap-8">
      <h3 className="text-3xl uppercase font-semibold text-primary">Menu</h3>
      <div className="w-full max-w-xl ">
        <table className="w-full text-left border-collapse uppercase">
          <thead>
            <tr className="text-sm text-muted-foreground border-b">
              <th className="pb-2"></th>
              <th className="pb-2 text-right">Small</th>
              <th className="pb-2 text-right">Large</th>
            </tr>
          </thead>

          <tbody>
            {menuItems.map((item, index) => (
              <tr key={index} className="border-b last:border-none">
                <td className="py-3 ">{item.name}</td>
                <td className="py-3 text-right">
                  {item.price_s ? `$${item.price_s}` : ""}
                </td>
                <td className="py-3 text-right">
                  {item.price_l ? `$${item.price_l}` : ""}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Menu;
