import React, { Component } from "react";

export default class RegistrationForm extends Component {
  state = {
    name: "",
    contact: "",
    preferences: "",
    submitted: false,
  };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.setState({ submitted: true });
    alert(`Registered!\nName: ${this.state.name}\nContact: ${this.state.contact}`);
  };

  render() {
    const { name, contact, preferences, submitted } = this.state;
    return (
      <form
        onSubmit={this.handleSubmit}
        className="bg-white shadow-md rounded-xl p-6 max-w-md mx-auto mt-6"
      >
        <h2 className="text-xl font-bold mb-4">Event Registration</h2>
        <input
          type="text"
          name="name"
          value={name}
          placeholder="Name"
          onChange={this.handleChange}
          required
          className="w-full p-2 mb-3 border rounded"
        />
        <input
          type="text"
          name="contact"
          value={contact}
          placeholder="Contact"
          onChange={this.handleChange}
          required
          className="w-full p-2 mb-3 border rounded"
        />
        <input
          type="text"
          name="preferences"
          value={preferences}
          placeholder="Preferences"
          onChange={this.handleChange}
          className="w-full p-2 mb-3 border rounded"
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition w-full"
        >
          {submitted ? "Registered!" : "Register"}
        </button>
      </form>
    );
  }
}
