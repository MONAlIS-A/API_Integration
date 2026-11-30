
import { useState, useEffect } from "react";

function Dashboard() {

    const [name, setName] = useState("");
    const [names, setNames] = useState([]);

    // GET API
    useEffect(() => {

        fetch("http://127.0.0.1:8000/api/names/")
            .then(response => response.json())
            .then(data => setNames(data))
            .catch(error => console.error(error));

    }, []);

    // POST API
    const handleSubmit = async () => {

        if (!name.trim()) return;

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/api/names/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ name }),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to save name");
            }

            const data = await response.json();

            setNames(prev => [data, ...prev]);
            setName("");

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div style={{ padding: "30px" }}>

            <h1>My Dashboard</h1>

            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <button onClick={handleSubmit}>
                Send Name
            </button>

            <h2>Names from Backend</h2>

            {names.map((item) => (
                <p key={item.id}>{item.name}</p>
            ))}

        </div>
    );
}

export default Dashboard;
