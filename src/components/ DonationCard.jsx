import React, { useState } from "react";

const DonationCard = () => {
  const [amount, setAmount] = useState("");

  const presetAmounts = [100, 500, 1000];
  const handleDonate = () => {
  if (!amount || amount <= 0) {
    alert("Please enter a valid donation amount");
    return;
  }

  console.log("Donation Amount:", amount);
  alert(`Proceeding to donate ₹${amount}`);
};


  return (
    <div style={styles.card}>
      <h2>Support Our Cause ❤️</h2>
      <p>Your small contribution can make a big difference.</p>

      <div style={styles.amountRow}>
        {presetAmounts.map((amt) => (
          <button
            key={amt}
            onClick={() => setAmount(amt)}
            style={{
              ...styles.amountBtn,
              backgroundColor: amount === amt ? "#2f80ed" : "#fff",
              color: amount === amt ? "#fff" : "#000",
            }}
          >
            ₹{amt}
          </button>
        ))}
      </div>

      <input
        type="number"
        placeholder="Enter custom amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={styles.input}
      />

      <button style={styles.donateBtn}>Donate Now</button>
    </div>
  );
};

const styles = {
  card: {
    maxWidth: "400px",
    margin: "50px auto",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    textAlign: "center",
    backgroundColor: "#fff",
  },
  amountRow: {
    display: "flex",
    justifyContent: "space-between",
    margin: "20px 0",
  },
  amountBtn: {
    padding: "10px 16px",
    borderRadius: "8px",
    border: "1px solid #2f80ed",
    cursor: "pointer",
    fontWeight: "600",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  donateBtn: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#2f80ed",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default DonationCard;
