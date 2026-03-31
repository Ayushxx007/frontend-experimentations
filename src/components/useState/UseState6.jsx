import React from 'react';

const UseState6 = () => {

  const [items, setItems] = React.useState(() => {
    return JSON.parse(localStorage.getItem("items")) || [];
  });

  const [input, setInput] = React.useState("");

  const handleClick = () => {
    if (!input.trim()) return;

    setItems(prev => [...prev, input]);
    setInput("");
  };

  React.useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  return (
    <div>
      <input
        className="bg-gray-300 rounded-full p-2 m-2"
        value={input}
        onChange={e => setInput(e.target.value)}
        type="text"
      />

      <button className="p-2 m-2 bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-4 border-b-4 border-blue-700 hover:border-blue-500 rounded" onClick={handleClick}>add item</button>

      <button className="p-2 m-2 bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-4 border-b-4 border-blue-700 hover:border-blue-500 rounded" onClick={() => setItems(prev => prev.slice(0, -1))}>
        remove item
      </button>

      <ol>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ol>
    </div>
  );
};

export default UseState6;