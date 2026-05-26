import React from "react";

const menuItems = [
  { name: "Espresso", price: "2.75", },
  { name: "Americano", price: "3.75", },
  { name: "Drip Coffee", price: "3.45",},
  { name: "Cortado", price: "3.85"},
  { name: "Flat White", price: "4.85",},
  { name: "Cappuccino", price: "4.65", },
  { name: "Cafe Latte", price: "5.25", },
  { name: "Hot Chocolate", price: "4.95",},
  { name: "Matcha", price: "6.25",  },
  { name: "Chai Latte", price: "5.25",  },
  { name: "Loose Leaf Tea", price: "4.95",  },
  { name: "+Non-Dairy", price: "1.00",  },
  { name: "+Extra Shot", price: "1.25",  },
  { name: "+Syrup", price: "0.75",  },
];

const Menu = () => {
  return (
    <section id="menu" className="min-h-screen flex flex-col items-center justify-center gap-8 px-6 md:px-20 ">
      <h3 className="text-3xl uppercase font-semibold text-primary font-header">Menu</h3>
      <div className="w-full max-w-xl ">
        <table className="w-full text-left border-collapse uppercase">
          <thead>
            <tr className="text-sm text-muted-foreground">
              <th className="pb-2"></th>
              <th className="pb-2 text-right"></th>
            </tr>
          </thead>

          <tbody>
            {menuItems.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="py-2">{item.name}</td>
                <td className="py-2 text-right">
                  {item.price ? `$${item.price}` : ""}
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
