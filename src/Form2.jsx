import React, { Component } from "react";

class Form2 extends Component {
  constructor() {
    super();
    this.state = {
      formdata: {
        name: "",
        email: "",
        mobile: "",
        semester: "",
        gender: "",
        message: "",
        password: "",
        confirmpassword: "",
        termsAccepted: false,
      },
      error: {},
    };
  }

  handleChanges = (e) => {
    const { name, value, type, checked } = e.target;
    this.setState((prevState) => ({
      formdata: {
        ...prevState.formdata,
        [name]: type === "checkbox" ? checked : value,
      },
    }));
  };

  validData = () => {
    const { formdata } = this.state;
    const newError = {};

    if (!formdata.name) {
      newError.name = "Please, Enter name";
    } else if (formdata.name.length < 2 || formdata.name.length > 10) {
      newError.name = "Name must be 2 to 10 characters long";
    } else if (!/^[A-Za-z\s]+$/.test(formdata.name)) {
      newError.name = "Name must contain only characters";
    }

    if (!formdata.email) {
      newError.email = "Please, Enter email";
    } else if (!formdata.email.includes("@") || !formdata.email.includes(".")) {
      newError.email = "Enter valid email";
    }

    if (!formdata.mobile) {
      newError.mobile = "Please, Enter mobile number";
    } else if (!/^[0-9]{10}$/.test(formdata.mobile)) {
      newError.mobile = "Mobile number must contain exactly 10 digits";
    }

    if (!formdata.semester) {
      newError.semester = "Please select semester";
    }

    if (!formdata.gender) {
      newError.gender = "Please select gender";
    }

    if (!formdata.message) {
      newError.message = "Please enter message";
    }

    if (!formdata.password) {
      newError.password = "Please enter password";
    }

    if (!formdata.confirmpassword) {
      newError.confirmpassword = "Please enter confirm password";
    } else if (formdata.password !== formdata.confirmpassword) {
      newError.confirmpassword = "Passwords do not match";
    }

    if (!formdata.termsAccepted) {
      newError.termsAccepted = "You must accept terms and conditions";
    }

    this.setState({ error: newError });
    return Object.keys(newError).length === 0;
  };

  handleSubmit = () => {
    if (this.validData()) {
      alert("Form submitted successfully");
      console.log(this.state.formdata);
    }
  };

  render() {
    const { formdata, error } = this.state;

    return (
      <>
        <h1>Register</h1>

        Name:
        <input
          type="text"
          name="name"
          value={formdata.name}
          onChange={this.handleChanges}
          placeholder="Enter Name"
        />
        <br />
        <span style={{ color: "red" }}>{error.name}</span>
        <br />

        Email:
        <input
          type="text"
          name="email"
          value={formdata.email}
          onChange={this.handleChanges}
          placeholder="Enter Email"
        />
        <br />
        <span style={{ color: "red" }}>{error.email}</span>
        <br />

        Mobile:
        <input
          type="text"
          name="mobile"
          value={formdata.mobile}
          onChange={this.handleChanges}
          placeholder="Enter Mobile No"
        />
        <br />
        <span style={{ color: "red" }}>{error.mobile}</span>
        <br />

        Semester:
        <select
          name="semester"
          value={formdata.semester}
          onChange={this.handleChanges}
        >
          <option value="">Select</option>
          {[...Array(8)].map((_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>
        <br />
        <span style={{ color: "red" }}>{error.semester}</span>
        <br />

        Gender:
        <input
          type="radio" name="gender" value="Male" checked={formdata.gender === "Male"} onChange={this.handleChanges}
        />
        Male
        <input type="radio" name="gender" value="Female" checked={formdata.gender === "Female"} onChange={this.handleChanges}
        />
        Female
        <br />
        <span style={{ color: "red" }}>{error.gender}</span>
        <br />

        Message:
        <input
          type="text"
          name="message"
          value={formdata.message}
          onChange={this.handleChanges}
          placeholder="Enter Message"
        />
        <br />
        <span style={{ color: "red" }}>{error.message}</span>
        <br />

        Password:
        <input
          type="password"
          name="password"
          value={formdata.password}
          onChange={this.handleChanges}
          placeholder="Enter Password"
        />
        <br />
        <span style={{ color: "red" }}>{error.password}</span>
        <br />

        Confirm Password:
        <input
          type="password"
          name="confirmpassword"
          value={formdata.confirmpassword}
          onChange={this.handleChanges}
          placeholder="Enter Confirm Password"
        />
        <br />
        <span style={{ color: "red" }}>{error.confirmpassword}</span>
        <br />

        <p>I Accept Terms & Conditions</p>
        <input
          type="checkbox"
          name="termsAccepted"
          checked={formdata.termsAccepted}
          onChange={this.handleChanges}
        />
        <br />
        <span style={{ color: "red" }}>{error.termsAccepted}</span>
        <br />

        <input type="button" value="Submit" onClick={this.handleSubmit} />
      </>
    );
  }
}

export default Form2;
