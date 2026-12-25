import { useState, useEffect } from "react";

import Form from "./Components/Form/Form";
import List from "./Components/List/List";
import Filter from "./Components/Filter/Filter";
import { nanoid } from "nanoid";


function App() {
  const [contacts, setContacts] = useState(() => {
    const contacts = localStorage.getItem("contacts");

    return contacts
      ? JSON.parse(contacts)
      : [
          { id: "id-1", name: "Rosie Simpson", number: "459-12-56" },
          { id: "id-2", name: "Hermione Kline", number: "443-89-12" },
          { id: "id-3", name: "Eden Clements", number: "645-17-79" },
          { id: "id-4", name: "Annie Copeland", number: "227-91-26" },
        ];
  });

  const [filter, setFilter] = useState("");
  const [number, setNumber] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  });

  

  const handleInput = (e) => {
    if (e.target.name === "name") {
      setName(e.target.value);
    }

    if (e.target.name === "number") {
      setNumber(e.target.value);
    }

    if (e.target.name === "filter") {
      setFilter(e.target.value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      id: nanoid(),
      name: name,
      number: number,
    };
    setContacts((prev) => [...prev, data]);
    setName("");
    setNumber("");
  };

  const handleDelete = (e) => {

    const id = e.target.closest("li").id



  setContacts(prev => prev.filter(contact => contact.id !== id))
   
    

  };

  const handleFilter = () => {
    return contacts.filter((contact) =>
      contact.name.toLowerCase().includes(filter.toLowerCase()),
    );
  };

  return (
    <>
      <Form
        name={name}
        number={number}
        onSubmit={handleSubmit}
        onInput={handleInput}
      />
      <Filter onFilter={handleInput} />
      <List contacts={handleFilter()} onDelete={handleDelete} />
    </>
  );
}

export default App;
