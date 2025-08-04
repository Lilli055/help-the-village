import { useState, useEffect } from "react";

const initialVillagers = [
  { name: "Melinda", emoji: "🐶", problem: "Versteht den Unterschied zwischen klassischem und operantem Konditionieren nicht." },
  { name: "Tom Nook", emoji: "🦝", problem: "Hat Schwierigkeiten, die Gedächtnissysteme zu unterscheiden." },
  { name: "Eufi", emoji: "🦉", problem: "Verwechselt Assimilation und Akkommodation." },
  { name: "K.K. Slider", emoji: "🎸", problem: "Will wissen, warum klassische Konditionierung wichtig ist." },
  { name: "Buhu", emoji: "👻", problem: "Versteht den Unterschied zwischen positiver und negativer Verstärkung nicht." },
];

export default function HelpTheVillage() {
  const [villagers, setVillagers] = useState(initialVillagers);
  const [points, setPoints] = useState(0);
  const [level, setLevel] = useState(1);
  const [customPoints, setCustomPoints] = useState(0);
  const [villagersPerLevel, setVillagersPerLevel] = useState(10);
  const [pointsPerVillager, setPointsPerVillager] = useState(5);
  const [newVillagerName, setNewVillagerName] = useState("");
  const [newVillagerProblem, setNewVillagerProblem] = useState("");
  const [newVillagerEmoji, setNewVillagerEmoji] = useState("🐾");

  useEffect(() => {
    const totalPointsNeeded = level * villagersPerLevel * pointsPerVillager;
    if (points >= totalPointsNeeded) {
      setLevel(level + 1);
    }
  }, [points]);

  const helpVillager = (index) => {
    setPoints(points + pointsPerVillager);
    const updated = [...villagers];
    updated.splice(index, 1);
    setVillagers(updated);
  };

  const addCustomPoints = () => {
    if (customPoints > 0) {
      setPoints(points + customPoints);
      setCustomPoints(0);
    }
  };

  const addNewVillager = () => {
    if (newVillagerName && newVillagerProblem) {
      setVillagers([
        ...villagers,
        { name: newVillagerName, problem: newVillagerProblem, emoji: newVillagerEmoji || "🐾" },
      ]);
      setNewVillagerName("");
      setNewVillagerProblem("");
      setNewVillagerEmoji("🐾");
    }
  };

  const progress =
    ((points % (villagersPerLevel * pointsPerVillager)) / (villagersPerLevel * pointsPerVillager)) * 100;

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", color: "#2e7d32" }}>🌳 Help the Village</h1>
      <p style={{ textAlign: "center" }}>
        Level: {level} | Punkte: {points}
      </p>
      <progress style={{ width: "100%" }} value={progress} max="100" />
      <div>
        {villagers.map((v, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", marginTop: 15, border: "1px solid #ddd", borderRadius: 5, padding: 10 }}>
            <div>
              <strong style={{ fontSize: 18 }}>
                {v.emoji} {v.name}
              </strong>
              <p style={{ margin: 0 }}>{v.problem}</p>
            </div>
            <button onClick={() => helpVillager(i)} style={{ cursor: "pointer" }}>
              Helfen (+{pointsPerVillager})
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 30 }}>
        <h3>🔧 Eigene Punkte hinzufügen</h3>
        <input
          type="number"
          value={customPoints}
          onChange={(e) => setCustomPoints(Number(e.target.value))}
          placeholder="z. B. 3"
          style={{ padding: 5, width: 100, marginRight: 10 }}
        />
        <button onClick={addCustomPoints}>Hinzufügen</button>
      </div>

      <div style={{ marginTop: 30 }}>
        <h3>🧑‍🌾 Neuen Villager hinzufügen</h3>
        <input
          placeholder="Name"
          value={newVillagerName}
          onChange={(e) => setNewVillagerName(e.target.value)}
          style={{ marginRight: 10, padding: 5 }}
        />
        <input
          placeholder="Problem"
          value={newVillagerProblem}
          onChange={(e) => setNewVillagerProblem(e.target.value)}
          style={{ marginRight: 10, padding: 5, width: 200 }}
        />
        <input
          placeholder="Emoji (optional)"
          value={newVillagerEmoji}
          onChange={(e) => setNewVillagerEmoji(e.target.value)}
          style={{ padding: 5, width: 50 }}
        />
        <button onClick={addNewVillager} style={{ marginLeft: 10 }}>
          Hinzufügen
        </button>
      </div>
    </div>
  );
}