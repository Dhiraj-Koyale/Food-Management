import React from "react";
import wec from "../src/images/f6.jpg";

const Donate = () => {
  const [username, setUsername] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [foodq, setFoodq] = React.useState("");
  const [state, setState] = React.useState("");
  const [error, setError] = React.useState(false);

  const donate = async (e) => {
    e.preventDefault(); // stop page reload

    if (!username || !mobile || !email || !address || !foodq || !state) {
      setError(true);
      return;
    }

    // example mobile length validation
    if (mobile.length < 10) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }

    try {
      const userInStorage = localStorage.getItem("user");
      const userId = userInStorage ? JSON.parse(userInStorage) : null;

      const response = await fetch("http://localhost:5000/donation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          mobile,
          email,
          address,
          foodq,
          state,
          userId,
        }),
      });

      const result = await response.json();
      console.log("Donation response:", result);

      alert("Donation submitted successfully!");

      // Clear the form
      setUsername("");
      setMobile("");
      setEmail("");
      setAddress("");
      setFoodq("");
      setState("");
      setError(false);
    } catch (err) {
      console.error("Error submitting donation:", err);
      alert("Error submitting donation. Please try again.");
    }
  };

  return (
    <section className="contactus-section">
      <div className="container">
        <div className="row">
          <div className="col-12 col-lg-10 mx-auto">
            <div className="row">
              <div className="contact-leftside col-12 col-lg-5">
                <h1 className="donate-h1 fw-bold">DONATE FOOD</h1>
                <figure>
                  <img src={wec} alt="contactImg" className="img-fluid" />
                </figure>
              </div>

              <div className="contact-rightside col-12 col-lg-7">
                <form onSubmit={donate}>
                  <div className="row">
                    <div className="col-12 col-lg-6 donate-input-field">
                      <input
                        type="text"
                        name="username"
                        id="username"
                        required
                        autoComplete="off"
                        className="form-control"
                        placeholder="Enter Your Full Name"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                      />
                      {error && !username && (
                        <span className="error">Enter valid name</span>
                      )}
                    </div>

                    <div className="col-12 col-lg-6 contact-input-field">
                      <input
                        type="text"
                        name="mobile"
                        id="mobile"
                        className="form-control"
                        placeholder="Enter your mobile no."
                        value={mobile}
                        onChange={(e) => {
                          // allow only digits
                          const onlyDigits = e.target.value.replace(/\D/g, "");
                          setMobile(onlyDigits);
                        }}
                        maxLength={15}
                      />
                      {error && !mobile && (
                        <span className="error">
                          Enter valid mobile number
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-12 col-lg-6 contact-input-field">
                      <input
                        type="text"
                        name="email"
                        id="email"
                        className="form-control"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      {error && !email && (
                        <span className="error">Enter valid email</span>
                      )}
                    </div>

                    <div className="col-12 col-lg-6 contact-input-field">
                      <input
                        type="text"
                        name="state"
                        id="state"
                        className="form-control"
                        placeholder="Select your state"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                      />
                      {error && !state && (
                        <span className="error">Enter valid state name</span>
                      )}
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-12 contact-input-field">
                      <input
                        type="text"
                        name="address"
                        id="address"
                        className="form-control"
                        placeholder="Enter your full address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                      />
                      {error && !address && (
                        <span className="error">Enter valid Address</span>
                      )}
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-12 contact-input-field">
                      <input
                        type="text"
                        name="foodq"
                        id="foodq"
                        className="form-control"
                        placeholder="Enter your food quantity"
                        value={foodq}
                        onChange={(e) => setFoodq(e.target.value)}
                      />
                      {error && !foodq && (
                        <span className="error">Enter valid quantity</span>
                      )}
                    </div>
                  </div>

                  <div className="form-check form-checkbox-style">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value=""
                      id="flexCheckChecked"
                    />
                    <label
                      className="form-check-label main-hero-para"
                      htmlFor="flexCheckChecked"
                    >
                      I agree that the Giver may contact me at the email address
                      or phone number mentioned above
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="btn-submit contact-input-field"
                  >
                    SUBMIT
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Donate;
