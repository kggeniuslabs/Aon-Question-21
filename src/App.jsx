import { useMemo, useState } from "react";
import "./App.css";

function App() {
  const [account, setAccount] = useState({
    name: "Rahul Sharma",
    accountNumber: "458796321045",
    balance: "75,000",
  });

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    accountNumber: "",
    balance: "",
  });

  const [error, setError] = useState("");

  const formattedBalance = useMemo(() => {
    const numeric = Number(String(account.balance).replace(/,/g, ""));
    return Number.isNaN(numeric)
      ? account.balance
      : numeric.toLocaleString("en-IN", { maximumFractionDigits: 0 });
  }, [account.balance]);

  const maskedAccountNumber = useMemo(() => {
    const lastFour = account.accountNumber.slice(-4);
    return `XXXX XXXX ${lastFour}`;
  }, [account.accountNumber]);

  const openModal = () => {
    setShowModal(true);
    setError("");
  };

  const closeModal = () => {
    setShowModal(false);
    setError("");
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.accountNumber || !formData.balance) {
      setError("Please fill in all required fields.");
      return;
    }

    if (isNaN(formData.balance) || Number(formData.balance) < 0) {
      setError("Please enter a valid account balance.");
      return;
    }

    if (!/^\d{8,18}$/.test(formData.accountNumber)) {
      setError("Account number should be 8 to 18 digits.");
      return;
    }

    setAccount({
      name: formData.name.trim(),
      accountNumber: formData.accountNumber.trim(),
      balance: formData.balance,
    });

    setFormData({
      name: "",
      accountNumber: "",
      balance: "",
    });

    setShowModal(false);
    setError("");
  };

  return (
    <div className="page-shell">
      <div className="glow glow-left" aria-hidden="true" />
      <div className="glow glow-right" aria-hidden="true" />

      <div className="container">
        <section className="dashboard-panel">
          <header className="panel-header">
            <div>
              <p className="eyebrow">Retail Banking</p>
              <h1>Customer Account Console</h1>
              <p className="sub-title">Monitor and manage profile details in one place.</p>
            </div>

            <button className="create-btn" onClick={openModal}>
              + Create Account
            </button>
          </header>

          <div className="account-card">
            <div className="card-header">
              <img
                src="https://cdn-icons-png.flaticon.com/512/2830/2830284.png"
                alt="Bank Logo"
                className="bank-logo"
              />

              <div>
                <h2>ABC National Bank</h2>
                <p className="status-pill">Verified Profile</p>
              </div>
            </div>

            <div className="card-body">
              <div className="detail-row">
                <span>Account Holder</span>
                <strong>{account.name}</strong>
              </div>

              <div className="detail-row">
                <span>Account Number</span>
                <strong>{maskedAccountNumber}</strong>
              </div>

              <div className="detail-row">
                <span>Available Balance</span>
                <strong className="balance">INR {formattedBalance}</strong>
              </div>

              <p className="note">Last refreshed: just now</p>
            </div>
          </div>
        </section>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-top">
              <h2>Create New Account</h2>
              <button type="button" className="close-icon" onClick={closeModal}>
                x
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Account Holder Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter account holder name"
                value={formData.name}
                onChange={handleChange}
              />

              <label>Account Number</label>
              <input
                type="text"
                name="accountNumber"
                placeholder="Enter account number"
                value={formData.accountNumber}
                onChange={handleChange}
                inputMode="numeric"
              />

              <label>Account Balance</label>
              <input
                type="number"
                name="balance"
                placeholder="Enter account balance"
                value={formData.balance}
                onChange={handleChange}
              />

              {error && <p className="error">{error}</p>}

              <div className="button-group">
                <button type="submit" className="save-btn">
                  Save Account
                </button>

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;