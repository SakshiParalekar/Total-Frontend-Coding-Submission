import React, { useState } from "react";

const TopicSearch = () => {
  const topics = [
    { id: 1, name: "Thermodynamics", category: "Physics" },
    { id: 2, name: "Organic Chemistry", category: "Chemistry" },
    { id: 3, name: "Calculus", category: "Mathematics" },
    { id: 4, name: "Microprocessors", category: "Computer Science" },
    { id: 5, name: "Human Anatomy", category: "Biology" }
  ];

  const [search, setSearch] = useState("");

  const filteredTopics = topics.filter(topic =>
    topic.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Topic Search</h2>

      <input
        type="text"
        placeholder="Search topics..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />

      {filteredTopics.length === 0 ? (
        <p style={styles.noData}>No topics found</p>
      ) : (
        <div style={styles.cardContainer}>
          {filteredTopics.map((topic) => (
            <div key={topic.id} style={styles.card}>
              <h3 style={styles.cardTitle}>{topic.name}</h3>
              <p style={styles.cardCategory}>Category: {topic.category}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { width: "60%", margin: "auto", padding: "20px" },
  heading: { textAlign: "center" },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    border: "1px solid #ccc",
    borderRadius: "8px",
  },
  cardContainer: { marginTop: "20px" },
  card: {
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "10px",
    background: "#fafafa",
  },
  cardTitle: { margin: 0 },
  cardCategory: { opacity: 0.7 },
  noData: { marginTop: "20px", color: "red", textAlign: "center" },
};

export default TopicSearch;
