import { useState, useEffect } from "react";

function Dashboard() {

    const [name, setName] = useState("");

    const [names, setNames] = useState([]);

    return (
        <div>
            <h1>My Dashboard</h1>

            <h3>Add Your Name</h3>

            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <button>
                Send Name
            </button>

            <h3>Names from Backend</h3>

            {names.map((item) => (
                <p key={item.id}>{item.name}</p>
            ))}

        </div>
    );
}

export default Dashboard;